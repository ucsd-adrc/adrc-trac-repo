package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

var dwsQueryByID = fmt.Sprintf(`
SELECT
	tbl_subject.subject_rec_id AS id,
	tbl_subject.initials,
	subject.dob,
	subject.dod,
	(dod-dob)/365  AS age,
	tbl_visits.yrinstudy AS yr_in_study,
	tbl_visits.exam AS exam_date,
	tbl_visits.PsychDate AS last_psych_date,
	IIf(tbl_subject.lstdx IS Null, tbl_subject_screen.contact_dx, tbl_subject.lstdx) AS last_diagnosis,
	tbl_subject.subject_status AS status,
	tbl_subject.subject_status_description AS status_description,
	tbl_visits.nurse AS coordinator,
	tbl_recruitment.recruitment_referral_source AS recruitment_referral,
	tbl_subject.subject_demographic_procedure_agree_consent_imaging AS agree_to_mri,
	tbl_subject_lab_mri.dateScanned AS last_mri,
	tbl_subject_lab_mri.protocol_title AS mri_protocol,
	tbl_subject.subject_demographic_procedure_agree_consent_imaging_con AS contra_mri,
	tbl_subject.subject_demographic_procedure_agree_lumbar_puncture AS agree_to_lp,
	tbl_subject_lab_lp.dateExtracted AS last_lp,
	tbl_subject_lab_lp.protocol_title AS lp_protocol,
	tbl_subject.subject_demographic_procedure_agree_lumbar_puncture_con AS contra_lp,
	tbl_subject.subject_demographic_procedure_agree_consent_amyloid_imaging AS agree_to_pet,
	tbl_subject_lab_amyloid.dateScanned AS last_pet,
	tbl_subject_lab_amyloid.protocol_title AS pet_protocol,
	tbl_subject.subject_demographic_procedure_agree_consent_pet_note AS contra_pet
	tbl_subject.subject_demographic_procedure_consent_autopsy as consent_autopsy
FROM tbl_subject
LEFT JOIN tbl_visits ON tbl_subject.subject_rec_id = tbl_visits.subject_rec_id
LEFT JOIN tbl_subject_lab_mri ON tbl_subject.subject_rec_id = tbl_subject_lab_mri.subject_rec_id
LEFT JOIN tbl_subject_lab_lp ON tbl_subject.subject_rec_id = tbl_subject_lab_lp.subject_rec_id
LEFT JOIN tbl_subject_lab_amyloid ON tbl_subject.subject_rec_id = tbl_subject_lab_amyloid.subject_rec_id
LEFT JOIN tbl_recruitment ON tbl_subject.subject_rec_id = tbl_recruitment.subject_rec_id
LEFT JOIN tbl_subject_screen ON tbl_subject.subject_rec_id = tbl_subject_screen.subject_rec_id
WHERE
	tbl_subject.subject_rec_id = $1
ORDER BY
	tbl_subject.regtryid;
`)

type dwsClient struct {
	DBClient domain.DBAccessor
}

func NewDwsClient(msc domain.DBAccessor) domain.DWSAccessor {
	return dwsClient{
		DBClient: msc,
	}
}

func (a dwsClient) ReadByID(id int64) (domain.DWS, error) {
	dws := domain.DWS{}

	err := a.DBClient.DB().Get(&dws, dwsQueryByID, id)

	return dws, err
}
