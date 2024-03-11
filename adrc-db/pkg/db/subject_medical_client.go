package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectScreenTableName = `tbl_subject_screen`

var subjectMedicalQuerySelectClause = fmt.Sprintf(`
SELECT
	A.id,
	A.create_date,
	A.create_by,
	A.subject_id,
	A.ms_stroke,
	A.ms_stroke_memo,
	A.ms_cancer,
	A.ms_cancer_memo,
	A.ms_diabetes_insulinDep,
	A.ms_HeadTraum_wloss,
	A.ms_trauma_comment,
	A.ms_psychiatric_dx,
	A.ms_psychiatric_dx_memo,
	A.ms_dementia_dx,
	A.ms_dementia_dx_memo,
	A.ms_mci_dx,
	A.ms_mci_dx_memo,
	B.procedure_agree_lumbar_puncture_con,
	B.procedure_agree_consent_lumbar_puncture_note,
	B.procedure_agree_consent_imaging_con,
	B.procedure_agree_consent_imaging_note,
	B.procedure_agree_consent_amyloid_imaging_con,
	B.procedure_agree_consent_pet_note,
	A.AD_disease_modifying,
	A.AD_disease_modifying_memo,
	A.AD_symptomatic,
	A.AD_symptomatic_memo,
	A.ms_famhxad,
	A.ADhx_comment
FROM        %s AS A
LEFT JOIN   %s AS B ON A.subject_id = B.id
`, subjectScreenTableName, subjectTablename)

var subjectMedicalQueryByID = fmt.Sprintf(`
%s
WHERE       A.id = $1
ORDER BY    A.id
`, subjectMedicalQuerySelectClause)

var subjectMedicalQueryBySubjectID = fmt.Sprintf(`
%s
WHERE       subject_id = $1
ORDER BY    A.id
`, subjectMedicalQuerySelectClause)

var subjectMedicalQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, subjectScreenTableName)
var subjectMedicalQueryMaxSubjectID = fmt.Sprintf(`
SELECT MAX(subject_id)
FROM %s
`, subjectScreenTableName)

type subjectMedicalClient struct {
	DBClient domain.DBAccessor
}

// ReadBySubjectID implements domain.SubjectMedicalAccessor.
// Return info relevant to Medical tab subject and screening table by subject ID.
// Return results in array.
// Return error if query is unsuccessful.
func (client subjectMedicalClient) ReadBySubjectID(subjId int64) ([]domain.SubjectMedical, error) {
	subjectMedical := []domain.SubjectMedical{}

	err := client.DBClient.DB().Select(&subjectMedical, subjectMedicalQueryBySubjectID, subjId)

	return subjectMedical, err
}

func NewSubjectMedicalClient(msc domain.DBAccessor) domain.SubjectMedicalAccessor {
	return subjectMedicalClient{
		DBClient: msc,
	}
}

func (client subjectMedicalClient) GetTableCount() (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, subjectMedicalQueryCount)

	return count, err
}

func (client subjectMedicalClient) GetMaxSubjectID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, subjectMedicalQueryMaxSubjectID)

	return id, err
}

func (client subjectMedicalClient) readByID(id int64) (domain.SubjectMedical, error) {
	subjectMedical := domain.SubjectMedical{}

	err := client.DBClient.DB().Get(&subjectMedical, subjectMedicalQueryByID, id)

	return subjectMedical, err
}

func (client subjectMedicalClient) Update(id int64, subjectMedical domain.SubjectMedical, fields []string) (domain.SubjectMedical, error) {
	emptySubjectMedical := domain.SubjectMedical{}
	oldSubjectMedical, err := client.readByID(id)
	if err != nil {
		return emptySubjectMedical, fmt.Errorf("subjectMedicalClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		return oldSubjectMedical, err
	}

	tx := client.DBClient.DB().MustBegin()
	updateStmts, err := GenerateUpdateStatements(*tx, subjectMedical, fields, map[string][]string{
		subjectTablename:       []string{"id", "subject_id"},
		subjectScreenTableName: []string{"id", "id"},
	})

	subjectMedical.ID = id
	subjectMedical.SubjectID = oldSubjectMedical.SubjectID
	if err != nil {
		return emptySubjectMedical, fmt.Errorf("subjectMedicalClient.Update GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(subjectMedical); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return emptySubjectMedical, fmt.Errorf("subjectMedicalClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return emptySubjectMedical, fmt.Errorf("subjectMedicalClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptySubjectMedical, fmt.Errorf("UPDATE failure on subjectMedical! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id)
}

// Create implements domain.subjectmedicalAccessor.
// Return ID of subjectmedical inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client subjectMedicalClient) Create(subjectMedical domain.SubjectMedical) (int64, error) {
	var id int64
	tx := client.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, subjectMedical)
	if err != nil {
		return -1, fmt.Errorf("subjectMedicalClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, subjectMedical); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return -1, fmt.Errorf("subjectMedicalClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return -1, fmt.Errorf("subjectMedicalClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}
	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("subjectMedicalClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

// Need to test
// DeleteByID implements domain.SubjectMedicalAccessor.
// DeleteByID entry from SubjectMedical table by ID.
// Return error if deletion is unsuccessful.
func (client subjectMedicalClient) DeleteByID(id int64) error {
	return client.DBClient.DeleteByID(id, subjectScreenTableName)
}
