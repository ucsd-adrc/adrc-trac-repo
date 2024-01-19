package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectmedicalTablename = `tbl_subject_medical`
const subjectmedicalSelectClause = `
SELECT
	id,
	subject_id,
	create_date,
	create_by,
	ms_stroke,
	COALESCE(ms_stroke_memo, '')									AS ms_stroke_memo,
	COALESCE(ms_cancer, '')											AS ms_cancer,
	COALESCE(ms_cancer_memo, '')									AS ms_cancer_memo,
	COALESCE(ms_diabetes_insulinDep, '')							AS ms_diabetes_insulindep,
	COALESCE(ms_HeadTraum_wloss, '')								AS ms_headtraum_wloss,
	COALESCE(ms_trauma_comment, '')									AS ms_trauma_comment,
	COALESCE(ms_psychiatric_dx, '')									AS ms_psychiatric_dx,
	COALESCE(ms_psychiatric_dx_memo, '')							AS ms_psychiatric_dx_memo,
	COALESCE(ms_dementia_dx, '')									AS ms_dementia_dx,
	COALESCE(ms_dementia_dx_memo, '')								AS ms_dementia_dx_memo,
	COALESCE(ms_mci_dx, '')											AS ms_mci_dx,
	COALESCE(ms_mci_dx_memo, '')									AS ms_mci_dx_memo,
	COALESCE(procedure_agree_lumbar_puncture_con, '')				AS procedure_agree_lumbar_puncture_con,
	COALESCE(procedure_agree_consent_lumbar_puncture_note, '')		AS procedure_agree_consent_lumbar_puncture_note,
	COALESCE(procedure_agree_consent_imaging_con, '')				AS procedure_agree_consent_imaging_con,
	COALESCE(procedure_agree_consent_imaging_note, '')				AS procedure_agree_consent_imaging_note,
	COALESCE(procedure_agree_consent_amyloid_imaging_con, '')		AS procedure_agree_consent_amyloid_imaging_con,
	COALESCE(procedure_agree_consent_pet_note, '')					AS procedure_agree_consent_pet_note,
	COALESCE(AD_disease_modifying, '')								AS ad_disease_modifying,
	COALESCE(AD_disease_modifying_memo, '')							AS ad_disease_modifying_memo,
	COALESCE(AD_symptomatic, '')									AS ad_symptomatic,
	COALESCE(AD_symptomatic_memo, '')								AS ad_symptomatic_memo,
	COALESCE(ms_famhxad, '')										AS ms_famhxad,
	COALESCE(ADhx_comment, '')										AS adhx_comment
`

var subjectmedicalQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", subjectmedicalSelectClause, subjectmedicalTablename, orderClause)
var subjectmedicalQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", subjectmedicalSelectClause, subjectmedicalTablename, orderClause)
var subjectmedicalQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, subjectmedicalTablename)
var subjectmedicalQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, subjectmedicalTablename)

type subjectmedicalClient struct {
	DBClient domain.DBAccessor
}

// ReadByID implements domain.SubjectMedicalAccessor.
// Return Staff entry from table by ID.
// Return result as either single entry in array or empty array.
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

func (client subjectmedicalClient) GetMaxID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, subjectmedicalQueryMaxID)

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
