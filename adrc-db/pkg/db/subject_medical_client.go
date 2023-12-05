package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectmedicalTablename = `tbl_subject_medical`
const subjectmedicalSelectClause = `
SELECT
	id,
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
func (client subjectmedicalClient) ReadByID(id int64) ([]domain.SubjectMedical, error) {
	subjectmedical := []domain.SubjectMedical{}

	err := client.DBClient.DB().Select(&subjectmedical, subjectmedicalQueryByID, id)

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
