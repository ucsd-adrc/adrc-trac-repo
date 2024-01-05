package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const visitsTablename = `tbl_subject_visit`
const visitsSelectClause = `
SELECT
    id,
    create_date,
    create_by,
    COALESCE(staff_id, 0)		AS staff_id,
    subject_id,
    (request_sent = b'1') 		AS request_sent,
    request_date,
    COALESCE(request_note, "")	AS request_note
`

var visitsQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = ?\n%s", visitsSelectClause, visitsTablename, orderClause)
var visitsfullQueryBySubjectID = `
SELECT
    A.id,
    A.create_date,
    A.create_by,
    A.subject_id,
    (A.request_sent = b'1')         AS request_sent,
    A.request_date,
    A.response_date,
    COALESCE(A.request_note, "")    AS request_note,
    COALESCE(B.first_name, "")      AS first_name,
    COALESCE(B.middle_name, "")     AS middle_name,
    COALESCE(B.last_name, "")       AS last_name,
    COALESCE(B.organization, "")    AS organization,
    COALESCE(B.department, "")      AS department,
    COALESCE(B.tel_primary, "")     AS tel_primary,
    COALESCE(B.fax_primary, "")     AS fax_primary
FROM 		tbl_recruitment_med_record  AS A
LEFT JOIN	tbl_staff                   AS B    ON A.staff_id=B.id
WHERE       subject_id = ?
ORDER BY    A.id
`

type visitsClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.MedRecordAccessor.
func (client visitsClient) Create(domain.Visits) (int64, error) {
	panic("unimplemented")
}

// Delete implements domain.MedRecordAccessor.
func (client visitsClient) Delete(id int64) error {
	panic("unimplemented")
}

// ReadBySubjectID implements domain.VisitsAccessor.
// Return Visits entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client visitsClient) ReadBySubjectID(subjId int64) ([]domain.Visits, error) {
	records := []domain.Visits{}

	err := client.DBClient.DB().Select(&records, visitsfullQueryBySubjectID, subjId)

	return records, err
}

func NewVisitsClient(msc domain.DBAccessor) domain.VisitsAccessor {
	return VisitsClient{
		DBClient: msc,
	}
}
