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
	COALESCE(request_note, "")	AS request_note
`

var medrecordQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = ?\n%s", medrecordSelectClause, medrecordTablename, orderClause)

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

	err := client.DBClient.DB().Select(&records, medrecordQueryBySubjectID, subjId)

	return records, err
}

func NewMedRecordClient(msc domain.DBAccessor) domain.MedRecordAccessor {
	return medrecordClient{
		DBClient: msc,
	}
}
