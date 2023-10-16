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
	first_name,
	COALESCE(middle_name, "")	AS middle_name,
	last_name,
	credentials,
	COALESCE(organization, "") 	AS organization,
	COALESCE(department, "") 	AS department,
	COALESCE(tel_primary, "") 	AS tel_primary,
	COALESCE(fax_primary, "")	AS fax_primary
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
