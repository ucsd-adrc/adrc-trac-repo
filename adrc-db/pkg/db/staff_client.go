package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const staffTablename = `tbl_staff`
const staffSelectClause = `
SELECT
	id,
	create_date,
	create_by,
	is_active,
	inactive_date,
	has_physician,
	is_from_ucsd,
	is_from_adrc,
	is_promatora,
	COALESCE(staff_type_id, 0)          AS staff_type_id,
	COALESCE(staff_location_id,0)       AS staff_location_id,
	COALESCE(staff_url, '')             AS staff_url,
	first_name,
	COALESCE(middle_name, '')           AS middle_name,
	last_name,
	COALESCE(credentials, '')           AS credentials,
	COALESCE(organization, '')          AS organization,
	COALESCE(department, '')            AS department,
	COALESCE(medical_group, '')         AS medical_group,
	COALESCE(outreach_speciality, '')   AS outreach_speciality,
	COALESCE(ucsd_mail_code, '')        AS ucsd_mail_code,
	COALESCE(email_alternate, '')       AS email_alternate,
	COALESCE(tel_primary, '')           AS tel_primary,
	COALESCE(tel_primary_ext, '')       AS tel_primary_ext,
	COALESCE(fax_primary, '')           AS fax_primary,
	COALESCE(fax_primary_note, '')      AS fax_primary_note,
	COALESCE(address1_street1, '')      AS address1_street1,
	COALESCE(address1_street2, '')      AS address1_street2,
	COALESCE(address1_city, '')         AS address1_city,
	COALESCE(address1_state, '')        AS address1_state,
	COALESCE(address1_zip, '')          AS address1_zip,
	outreach_visit_date,
	COALESCE(visit_notes, '')           AS visit_notes
`

var staffQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", staffSelectClause, staffTablename, orderClause)
var staffQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", staffSelectClause, staffTablename, orderClause)
var staffQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1?\n%s\nLIMIT $2", staffSelectClause, staffTablename, orderClause)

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
func (client staffClient) ReadRange(offset int64, limit int64) ([]domain.Staff, int64, error) {
	staff := []domain.Staff{}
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
		return make([]domain.Staff, 0), count, err
	}

	return staff, count, nil
}

// ReadAll implements domain.StaffAccessor.
// Return list of all Staff currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (client staffClient) ReadAll() ([]domain.Staff, error) {
	staff := []domain.Staff{}

	if err := client.DBClient.DB().Select(&staff, staffQueryAll); err != nil {
		return make([]domain.Staff, 0), err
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
