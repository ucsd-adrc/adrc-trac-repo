package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const staffTablename = `tbl_staff`

var staffQueryByID = fmt.Sprintf(`
SELECT 
	A.id,
	A.create_date,
	A.create_by,
	A.first_name,
	A.middle_name,
	A.last_name,
	A.credentials,
	A.staff_type_combo,
	A.organization,
	A.department,
	A.medical_group,
	A.outreach_speciality,
	A.staff_location_id,
	A.ucsd_mail_code,
	A.inactive_date,
	A.is_active,
	A.has_clinician,
	A.is_from_ucsd,
	A.is_from_adrc,
	A.is_promatora,
	A.tel_primary,
	A.tel_primary_ext,
	A.tel_primary_note,
	A.fax_primary,
	A.fax_primary_note,
	A.med_record_tel AS med_record_tel,
	A.med_record_fax AS med_record_fax, 
	A.email_primary,
	A.email_alternate,
	A.staff_url,
	A.address1_street1,
	A.address1_street2,
	A.address1_city,
	A.address1_state,
	A.address1_zip,
	A.outreach_visit_date,
	A.visit_notes,
	(CASE
		WHEN A.inactive_date IS NOT NULL THEN 'INACTIVE'
	 	WHEN A.create_date IS NOT NULL THEN 'ACTIVE'
	 END) AS status,
	(CASE
		WHEN A.inactive_date IS NOT NULL THEN A.inactive_date
	 	WHEN A.create_date IS NOT NULL THEN A.create_date
	 END) AS status_date
FROM %s AS A
WHERE id = $1
%s`, staffTablename, orderClause)

const staffLookupSelectClause = `
SELECT
	id,
	last_name,
	middle_name,
	first_name,
	credentials,
	is_active,
	email_primary
`

var staffQueryAll = fmt.Sprintf(`%s
FROM %s
%s`, staffLookupSelectClause, staffTablename, orderClause)

var staffQueryLimit = fmt.Sprintf(`%s
FROM %s
WHERE id > $1
%s
LIMIT $2`, staffLookupSelectClause, staffTablename, orderClause)

var staffQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, staffTablename)

var staffQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, staffTablename)

type staffClient struct {
	DBClient domain.DBAccessor
}

// ReadByID implements domain.StaffAccessor.
// Return Staff entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client staffClient) ReadByID(id int64) (domain.Staff, error) {
	logger.DBLogger.Info("Start", "service", "staffClient", "function", "staffClient.ReadByID")

	staff := domain.Staff{}

	err := client.DBClient.DB().Get(&staff, staffQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error w/ staffClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&staff", &staff,
			"staffQueryByID", staffQueryByID,
			"id", id), "error", err.Error(), "service", "staffClient", "function", "staffClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.ReadByID")

	return staff, err
}

// ReadRange implements domain.StaffAccessor.
// Return a range of Staff entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned subject as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (client staffClient) ReadRange(offset int64, limit int64) ([]domain.StaffLookup, int64, error) {
	logger.DBLogger.Info("Start", "service", "staffClient", "function", "staffClient.ReadRange")

	staff := []domain.StaffLookup{}
	var count int64

	if err := client.DBClient.DB().Get(&count, staffQueryCount); err != nil {
		logger.DBLogger.Error("Error w/ staffClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&count", &count,
			"staffQueryCount", staffQueryCount), "error", err.Error(), "service", "staffClient", "function", "staffClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.ReadRange")

		return staff, count, err
	}

	if limit == 0 {
		staff, err := client.ReadAll()
		if err != nil {
			logger.DBLogger.Error("Error w/ staffClient.ReadAll()", "error", err.Error(), "service", "staffClient", "function", "staffClient.ReadRange")
			logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.ReadRange")

			return staff, count, err
		}

		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.ReadRange")

		return staff, count, nil
	}

	if err := client.DBClient.DB().Select(&staff, staffQueryLimit, offset, limit); err != nil {
		logger.DBLogger.Error("Error w/ staffClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&staff", &staff,
			"staffQueryLimit", staffQueryLimit,
			"offset", offset,
			"limit", limit), "error", err.Error(), "service", "staffClient", "function", "staffClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.ReadRange")

		return make([]domain.StaffLookup, 0), count, err
	}

	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.ReadRange")

	return staff, count, nil
}

// ReadAll implements domain.StaffAccessor.
// Return list of all StaffLookup currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (client staffClient) ReadAll() ([]domain.StaffLookup, error) {
	logger.DBLogger.Info("Start", "service", "staffClient", "function", "staffClient.ReadAll")

	staff := []domain.StaffLookup{}

	if err := client.DBClient.DB().Select(&staff, staffQueryAll); err != nil {
		logger.DBLogger.Error("Error w/ staffClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&staff", &staff,
			"staffQueryAll", staffQueryAll), "error", err.Error(), "service", "staffClient", "function", "staffClient.ReadAll")
		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.ReadAll")

		return make([]domain.StaffLookup, 0), err
	}

	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.ReadAll")
	return staff, nil
}

// Update implements domain.SubjectAccessor.
// Return modified entry for Subject entry updated in table.
// Return error upon encountering any failure in query.
func (client staffClient) Update(id int64, staff domain.Staff, fields []string) (domain.Staff, error) {
	logger.DBLogger.Info("Start", "service", "staffClient", "function", "staffClient.Update")

	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Update")

		return client.ReadByID(id)
	}

	query := CreateUpdateQuery(staffTablename, staff, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyStaff := domain.Staff{}

	staff.ID = id
	if _, err := tx.NamedExec(query, staff); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on subject! Unable to rollback", "error", rollbackErr.Error(), "service", "staffClient", "function", "staffClient.Update")
			logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Update")

			return emptyStaff, fmt.Errorf("UPDATE critical error on subject! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", staffTablename), "error", err.Error(), "service", "staffClient", "function", "staffClient.Update")
		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Update")

		return emptyStaff, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", staffTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on subject! Unable to complete transactions", "error", commitErr.Error(), "service", "staffClient", "function", "staffClient.Update")
		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Update")

		return emptyStaff, fmt.Errorf("UPDATE failure on subject! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Update")

	return client.ReadByID(staff.ID)
}

func NewStaffClient(msc domain.DBAccessor) domain.StaffAccessor {
	return staffClient{
		DBClient: msc,
	}
}

func (client staffClient) GetTableCount() (int64, error) {
	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.GetTableCount")

	var count int64

	err := client.DBClient.DB().Get(&count, staffQueryCount)

	if err != nil {
		logger.DBLogger.Error("Error w/ staffClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&count", &count,
			"staffQueryCount", staffQueryCount), "error", err.Error(), "service", "staffClient", "function", "staffClient.GetTableCount")
	}

	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.GetTableCount")

	return count, err
}

func (client staffClient) GetMaxID() (int64, error) {
	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.GetMaxID")

	var id int64

	err := client.DBClient.DB().Get(&id, staffQueryMaxID)

	if err != nil {
		logger.DBLogger.Error("Error w/ staffClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&id", &id,
			"staffQueryMaxID", staffQueryMaxID), "error", err.Error(), "service", "staffClient", "function", "staffClient.GetMaxID")
	}

	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.GetMaxID")

	return id, err
}

// Create implements domain.StaffAccessor.
// Return ID of contacts inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client staffClient) Create(staff domain.Staff) (int64, error) {
	logger.DBLogger.Info("Start", "service", "staffClient", "function", "staffClient.Create")

	var id int64
	tx := client.DBClient.DB().MustBegin()

	query := CreateInsertQuery(staffTablename, staff)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		logger.DBLogger.Error("Error w/ PrepareNamed", slog.Group(
			"params",
			"query", query), "error", err.Error(), "service", "staffClient", "function", "staffClient.Create")
		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Create")

		return -1, fmt.Errorf("staffClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, staff); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("Executing INSERT critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "staffClient", "function", "staffClient.Create")
			logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Create")

			return -1, fmt.Errorf("staffClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		logger.DBLogger.Error("Executing INSERT error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "staffClient", "function", "staffClient.Create")
		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Create")

		return -1, fmt.Errorf("staffClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("Commit transaction error", "error", commitErr.Error(), "service", "staffClient", "function", "staffClient.Create")
		logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Create")

		return -1, fmt.Errorf("staffClient.Create commit transaction error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.Create")

	return id, nil
}

// DeleteByID implements domain.StaffAccessor.
// DeleteByID entry from Staff table by ID.
// Return error if deletion is unsuccessful.
func (client staffClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "staffClient", "function", "staffClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, staffTablename)

	if err != nil {
		logger.DBLogger.Error("Error w/ staffClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"staffTablename", staffTablename), "error", err.Error(), "service", "staffClient", "function", "staffClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "staffClient", "function", "staffClient.DeleteByID")

	return err
	// return client.DBClient.DeleteByID(id, staffTablename)
}
