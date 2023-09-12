package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const medrecordTablename = `tbl_recruitment_med_record`
const medrecordSelectClause = `
SELECT
	id,
	staff_id,
	subject_id,
	request_sent,
	request_date,
	request_note,
`

var medrecordQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = ?\n%s", medrecordTablename, medrecordSelectClause, orderClause)

type medrecordClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.MedRecordAccessor.
func (medrecordClient) Create(domain.MedRecord) (int64, error) {
	panic("unimplemented")
}

// Delete implements domain.MedRecordAccessor.
func (medrecordClient) Delete(id int64) error {
	panic("unimplemented")
}

// ReadBySubjectID implements domain.MedRecordAccessor.
func (medrecordClient) ReadBySubjectID(subjId int64) ([]domain.MedRecord, error) {
	panic("unimplemented")
}

func NewMedRecordClient(msc domain.DBAccessor) domain.MedRecordAccessor {
	return medrecordClient{
		DBClient: msc,
	}
}
