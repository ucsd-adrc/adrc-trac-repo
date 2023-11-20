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
	ms_stroke_memo,
	ms_cancer,
	ms_cancer_memo,
	ms_diabetes_insulinDep,
	ms_HeadTraum_wloss,
	ms_trauma_comment,
	ms_psychiatric_dx,
	ms_psychiatric_dx_memo,
	ms_dementia_dx,
	ms_dementia_dx_memo,
	ms_mci_dx,
	ms_mci_dx_memo,
	procedure_agree_lumbar_puncture_con,
	procedure_agree_consent_lumbar_puncture_note,
	procedure_agree_consent_imaging_con,
	procedure_agree_consent_imaging_note,
	procedure_agree_consent_amyloid_imaging_con,
	procedure_agree_consent_pet_note,
	AD_disease_modifying,
	AD_disease_modifying_memo,
	AD_symptomatic,
	AD_symptomatic_memo,
	ms_famhxad,
	ADhx_comment
`

var subjectmedicalQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = ?\n%s", subjectmedicalSelectClause, subjectmedicalTablename, orderClause)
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
