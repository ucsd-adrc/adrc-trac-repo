package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectScreenTableName = `tbl_subject_screen`

var subjectmedicalQueryBySubjectID = fmt.Sprintf(`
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
WHERE       subject_id = $1
ORDER BY    A.id
`, subjectScreenTableName, subjectTablename)

var subjectmedicalQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, subjectScreenTableName)
var subjectmedicalQueryMaxSubjectID = fmt.Sprintf(`
SELECT MAX(subject_id)
FROM %s
`, subjectScreenTableName)

type subjectmedicalClient struct {
	DBClient domain.DBAccessor
}

// ReadBySubjectID implements domain.SubjectMedicalAccessor.
// Return info relevant to Medical tab subject and screening table by subject ID.
// Return results in array.
// Return error if query is unsuccessful.
func (client subjectmedicalClient) ReadBySubjectID(subjId int64) ([]domain.SubjectMedical, error) {
	subjectmedical := []domain.SubjectMedical{}

	err := client.DBClient.DB().Select(&subjectmedical, subjectmedicalQueryBySubjectID, subjId)

	return subjectmedical, err
}

func NewSubjectMedicalClient(msc domain.DBAccessor) domain.SubjectMedicalAccessor {
	return subjectmedicalClient{
		DBClient: msc,
	}
}

func (client subjectmedicalClient) GetTableCount() (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, subjectmedicalQueryCount)

	return count, err
}

func (client subjectmedicalClient) GetMaxSubjectID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, subjectmedicalQueryMaxSubjectID)

	return id, err
}

func (client subjectmedicalClient) readByID(id int64) (domain.SubjectMedical, error) {
	subjectmedical := domain.SubjectMedical{}

	err := client.DBClient.DB().Get(&subjectmedical, subjectmedicalQueryByID, id)

	return subjectmedical, err
}

func (client subjectmedicalClient) Update(id int64, subjectmedical domain.SubjectMedical, fields []string) (domain.SubjectMedical, error) {
	if len(fields) == 0 {
		return client.readByID(id)
	}

	query := CreateUpdateQuery(subjectmedicalTablename, subjectmedical, fields)
	tx := client.DBClient.DB().MustBegin()

	emptySubjectMedical := domain.SubjectMedical{}

	subjectmedical.ID = id
	if _, err := tx.NamedExec(query, subjectmedical); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptySubjectMedical, fmt.Errorf("UPDATE critical error on subjectmedical! Unable to rolback, error: %s", rollbackErr)
		}
		return emptySubjectMedical, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", subjectmedicalTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptySubjectMedical, fmt.Errorf("UPDATE failure on subjectmedical! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id)
}

// Create implements domain.subjectmedicalAccessor.
// Return ID of subjectmedical inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client subjectmedicalClient) Create(subjectmedical domain.SubjectMedical) (int64, error) {
	var id int64
	tx := client.DBClient.DB().MustBegin()

	query := CreateInsertQuery(subjectmedicalTablename, subjectmedical)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		return -1, fmt.Errorf("subjectmedicalClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, subjectmedical); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return -1, fmt.Errorf("subjectmedicalClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		return -1, fmt.Errorf("subjectmedicalClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("subjectmedicalClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

// Need to test
// DeleteByID implements domain.SubjectMedicalAccessor.
// DeleteByID entry from SubjectMedical table by ID.
// Return error if deletion is unsuccessful.
func (client subjectmedicalClient) DeleteByID(id int64) error {
	return client.DBClient.DeleteByID(id, subjectmedicalTablename)
}
