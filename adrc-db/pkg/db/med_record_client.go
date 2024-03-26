package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const medrecordTablename = `tbl_recruitment_med_record`

var medrecordQuerySelectClause = fmt.Sprintf(`
SELECT
    A.id,
    A.create_date,
    A.create_by,
    A.subject_id,
    COALESCE(A.staff_id, 0)         AS staff_id,
    A.request_date                  AS request_date,
    A.response_date                 AS response_date,
    COALESCE(A.request_note, '')    AS request_note,
    COALESCE(B.first_name, '')      AS first_name,
    COALESCE(B.middle_name, '')     AS middle_name,
    COALESCE(B.last_name, '')       AS last_name,
    COALESCE(B.credentials, '')     AS credentials,
    COALESCE(B.organization, '')    AS organization,
    COALESCE(B.department, '')      AS department,
    COALESCE(B.tel_primary, '')     AS tel_primary,
    COALESCE(B.fax_primary, '')     AS fax_primary
FROM        %s  AS A
LEFT JOIN	%s  AS B ON A.staff_id=B.id
`, medrecordTablename, staffTablename)

var medrecordQueryBySubjectID = fmt.Sprintf(`
%s
WHERE       subject_id = $1
ORDER BY    A.id
`, medrecordQuerySelectClause)

var medrecordQueryByID = fmt.Sprintf(`
%s
WHERE       A.id = $1
ORDER BY    A.id
`, medrecordQuerySelectClause)

type medrecordClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.MedRecordAccessor.
func (client medrecordClient) Create(medRecord domain.MedRecord) (int64, error) {
	var id int64
	tx := client.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, medRecord)
	if err != nil {
		return -1, fmt.Errorf("medrecordClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, medRecord); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return -1, fmt.Errorf("medrecordClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return -1, fmt.Errorf("medrecordClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}
	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("medrecordClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

// Delete implements domain.MedRecordAccessor.
func (client medrecordClient) DeleteByID(id int64) error {
	return client.DBClient.DeleteByID(id, medrecordTablename)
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

func (client medrecordClient) readByID(id int64) (domain.MedRecord, error) {
	medRecord := domain.MedRecord{}

	err := client.DBClient.DB().Get(&medRecord, medrecordQueryByID, id)

	return medRecord, err
}

func (client medrecordClient) Update(id int64, medRecord domain.MedRecord, fields []string) (domain.MedRecord, error) {
	emptyMedRecord := domain.MedRecord{}
	oldMedRecord, err := client.readByID(id)
	if err != nil {
		return emptyMedRecord, fmt.Errorf("medrecordClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		return oldMedRecord, err
	}

	tx := client.DBClient.DB().MustBegin()

	updateStmts, err := GenerateUpdateStatements(*tx, medRecord, fields, map[string][]string{
		staffTablename:     {"id", "staff_id"},
		medrecordTablename: {"id", "id"},
	})

	medRecord.ID = id
	medRecord.SubjectID = oldMedRecord.SubjectID
	medRecord.StaffID = oldMedRecord.StaffID
	if err != nil {
		return emptyMedRecord, fmt.Errorf("medrecordClient.Update GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(medRecord); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return emptyMedRecord, fmt.Errorf("medrecordClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return emptyMedRecord, fmt.Errorf("medrecordClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyMedRecord, fmt.Errorf("UPDATE failure on medRecord! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id)
}
