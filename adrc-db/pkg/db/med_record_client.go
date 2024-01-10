package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const medrecordTablename = `tbl_recruitment_med_record`
const medrecordSelectClause = `
SELECT
    id,
    create_date,
    create_by,
    COALESCE(staff_id, 0)		AS staff_id,
    subject_id,
    (request_sent = b'1') 		AS request_sent,
    request_date,
    COALESCE(request_note, '')	AS request_note
`

var medrecordQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = ?\n%s", medrecordSelectClause, medrecordTablename, orderClause)
var medrecordfullQueryBySubjectID = `
SELECT
    A.id,
    A.create_date,
    A.create_by,
    A.subject_id,
    (A.request_sent = true)         AS request_sent,
    A.request_date,
    A.response_date,
    COALESCE(A.request_note, '')    AS request_note,
    COALESCE(B.first_name, '')      AS first_name,
    COALESCE(B.middle_name, '')     AS middle_name,
    COALESCE(B.last_name, '')       AS last_name,
    COALESCE(B.organization, '')    AS organization,
    COALESCE(B.department, '')      AS department,
    COALESCE(B.tel_primary, '')     AS tel_primary,
    COALESCE(B.fax_primary, '')     AS fax_primary
FROM 		tbl_recruitment_med_record  AS A
LEFT JOIN	tbl_staff                   AS B    ON A.staff_id=B.id
WHERE       subject_id = $1
ORDER BY    A.id
`

type medrecordClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.MedRecordAccessor.
func (client medrecordClient) Create(domain.MedRecord) (int64, error) {
	panic("unimplemented")
}

// Delete implements domain.MedRecordAccessor.
func (client medrecordClient) Delete(id int64) error {
	panic("unimplemented")
}

// ReadBySubjectID implements domain.MedRecordAccessor.
// Return MedRecord entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client medrecordClient) ReadBySubjectID(subjId int64) ([]domain.MedRecord, error) {
	records := []domain.MedRecord{}

	err := client.DBClient.DB().Select(&records, medrecordfullQueryBySubjectID, subjId)

	return records, err
}

func NewMedRecordClient(msc domain.DBAccessor) domain.MedRecordAccessor {
	return medrecordClient{
		DBClient: msc,
	}
}
