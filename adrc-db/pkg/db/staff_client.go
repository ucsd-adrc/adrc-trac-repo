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
	COALESCE(credentials, "") 	AS credentials,
	COALESCE(organization, "") 	AS organization,
	COALESCE(department, "") 	AS department,
	COALESCE(tel_primary, "") 	AS tel_primary,
	COALESCE(fax_primary, "")	AS fax_primary
`


var staffQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", staffSelectClause, staffTablename, orderClause)
var staffQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = ?\n%s", staffSelectClause, staffTablename, orderClause)
var staffQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > ?\n%s\nLIMIT ?", staffSelectClause, staffTablename, orderClause)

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
func (client staffClient) ReadAll()([]domain.Staff, error) {
	staff := []domain.Staff{}

	if err := client.DBClient.DB().Select(&staff, staffQueryAll); err != nil {
		return make([]domain.Staff, 0), err
	}

	return staff, nil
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
