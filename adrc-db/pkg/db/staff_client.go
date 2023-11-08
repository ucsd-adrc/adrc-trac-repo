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
	staff_type_id,
	staff_location_id,
	staff_url,
	first_name,
	COALESCE(middle_name, "")	AS middle_name,
	last_name,
	credentials,
	COALESCE(organization, "") 	AS organization,
	COALESCE(department, "") 	AS department,
	medical_group, 
	outreach_specialty,
	ucsd_mail_code,
	email_alternate,
	COALESCE(tel_primary, "") 	AS tel_primary,
	tel_primary_ext,
	COALESCE(fax_primary, "")	AS fax_primary,
	fax_primary_note,
	address1_street1,
	address1_street2,
	address1_city, 
	address1_state, 
	address1_zip,
	outreach_visit_date,
	visit_notes
`

var staffQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = ?\n%s", staffSelectClause, staffTablename, orderClause)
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
func (client staffClient) ReadByID(id int64) ([]domain.Staff, error) {
	staff := []domain.Staff{}

	err := client.DBClient.DB().Select(&staff, staffQueryByID, id)

	return staff, err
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
