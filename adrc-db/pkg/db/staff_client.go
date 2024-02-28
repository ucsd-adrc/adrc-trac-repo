package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const staffTablename = `tbl_staff`

var staffQueryByID = fmt.Sprintf(`
SELECT
	id,
	create_date,
	create_by,
	first_name,
	middle_name,
	last_name,
	credentials,
	staff_type_combo,
	organization,
	department,
	medical_group,
	outreach_speciality,
	staff_location_id,
	ucsd_mail_code,
	inactive_date,
	is_active,
	has_physician,
	is_from_ucsd,
	is_from_adrc,
	is_promatora,
	tel_primary,
	tel_primary_ext,
	tel_primary_note,
	fax_primary,
	fax_primary_note,
	email_primary,
	email_alternate,
	staff_url,
	address1_street1,
	address1_street2,
	address1_city,
	address1_state,
	address1_zip,
	outreach_visit_date,
	visit_notes
FROM %s
WHERE id = $1
%s`, staffTablename, orderClause)

const staffLookupSelectClause = `
SELECT
	id,
	last_name,
	middle_name,
	first_name,
	credentials,
	is_active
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
	staff := domain.Staff{}

	err := client.DBClient.DB().Get(&staff, staffQueryByID, id)

	return staff, err
}

// ReadRange implements domain.StaffAccessor.
// Return a range of Staff entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned subject as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (client staffClient) ReadRange(offset int64, limit int64) ([]domain.StaffLookup, int64, error) {
	staff := []domain.StaffLookup{}
	var count int64

	if err := client.DBClient.DB().Get(&count, staffQueryCount); err != nil {
		return staff, count, err
	}

	if limit == 0 {
		staff, err := client.ReadAll()
		if err != nil {
			return staff, count, err
		}

		return staff, count, nil
	}

	if err := client.DBClient.DB().Select(&staff, staffQueryLimit, offset, limit); err != nil {
		return make([]domain.StaffLookup, 0), count, err
	}

	return staff, count, nil
}

// ReadAll implements domain.StaffAccessor.
// Return list of all StaffLookup currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (client staffClient) ReadAll() ([]domain.StaffLookup, error) {
	staff := []domain.StaffLookup{}

	if err := client.DBClient.DB().Select(&staff, staffQueryAll); err != nil {
		return make([]domain.StaffLookup, 0), err
	}

	return staff, nil
}

// Update implements domain.SubjectAccessor.
// Return modified entry for Subject entry updated in table.
// Return error upon encountering any failure in query.
func (client staffClient) Update(id int64, staff domain.Staff, fields []string) (domain.Staff, error) {
	if len(fields) == 0 {
		return client.ReadByID(id)
	}

	query := CreateUpdateQuery(staffTablename, staff, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyStaff := domain.Staff{}

	staff.ID = id
	if _, err := tx.NamedExec(query, staff); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptyStaff, fmt.Errorf("UPDATE critical error on subject! Unable to rolback, error: %s", rollbackErr)
		}
		return emptyStaff, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", staffTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyStaff, fmt.Errorf("UPDATE failure on subject! Unable to complete transactions, error: %s", commitErr)
	}

	return client.ReadByID(staff.ID)
}

func NewStaffClient(msc domain.DBAccessor) domain.StaffAccessor {
	return staffClient{
		DBClient: msc,
	}
}

func (client staffClient) GetTableCount() (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, staffQueryCount)

	return count, err
}

func (client staffClient) GetMaxID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, staffQueryMaxID)

	return id, err
}
