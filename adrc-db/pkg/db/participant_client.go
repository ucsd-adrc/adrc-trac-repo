package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

var participantQueryByID = fmt.Sprintf(`
SELECT
	subject.id,
    subject.adrc_long_id,
    subject.initials,
	subject.first_name,
	subject.last_name,
	subject.middle_name,
	subject.dob,
	(dod-dob)/365                        AS age,
    (SELECT MAX(yr_in_study) FROM tbl_visits WHERE subject_id = subject.id) AS yr_in_study,
	subject.dod,
	subject.demographic_country_origin,
    subject.hispanic,
    subject.education_level,
    subject.demographic_language_testing,
    recruitment.referral_source_combo,
    recruitment.referral_is_nonprof_combo,
    recruitment.facilitating_program_combo,
    recruitment.initial_contact_date,
    recruitment.referring_clinician_name,
    recruitment.referral_comments,
    contact.contact_type,
    contact.email_primary,
    contact.email_secondary,
    contact.tel_home,
    contact.tel_work,
    contact.tel_mobile,
    contact.preferred_phone,
    screen.ms_stroke,
    screen.ms_stroke_memo,
    screen.ms_cancer,
    screen.ms_cancer_memo,
    screen.ms_diabetes_insulinDep,
    screen.ms_HeadTraum_wloss,
    screen.ms_trauma_comment,
    screen.ms_psychiatric_dx,
    screen.ms_psychiatric_dx_memo,
    screen.ms_dementia_dx,
    screen.ms_dementia_dx_memo,
    screen.ms_mci_dx,
    screen.ms_mci_dx_memo,
    screen.AD_disease_modifying,
    screen.AD_disease_modifying_memo,
    screen.AD_symptomatic,
    screen.AD_symptomatic_memo,
    screen.ms_famhxad,
    screen.ADhx_comment,
    subject.demographic_procedure_agree_consent_autopsy_signed,
    subject.demographic_procedure_agree_consent_imaging,
    subject.demographic_procedure_agree_consent_imaging_con,
    subject.demographic_procedure_agree_consent_imaging_note,
    subject.demographic_procedure_agree_lumbar_puncture,
    subject.demographic_procedure_agree_lumbar_puncture_con,
    subject.demographic_procedure_agree_consent_lumbar_puncture_note,
    subject.demographic_procedure_agree_consent_amyloid_imaging,
    subject.demographic_procedure_agree_consent_pet_note,
    subject.demographic_procedure_agree_consent_amyloid_imaging_con,
    visits.drs,
    visits.moca,
    visits.mmse,
    visits.cdr_glob,
    visits.visit_date,
    (SELECT MAX(yr_in_study) FROM tbl_visits WHERE subject_id = tbl_subject.id) AS current_yr_in_study FROM tbl_subject AS yr_in_study,
    visits.lm_date,
    visits.lm_immediate_recall,
    visits.lm_delayed_recall,
    visits.cs_date,
    visits.cs_immediate_recall,
    visits.cs_delayed_recall,
    visits.source_protocol,
    visits.subjective_complaint_date,
    visits.subjective_complaint,
    visits.cog_comment,
    visits.moca_mis,
    visits.t_moca
FROM %s AS subject
LEFT JOIN %s AS recruitment ON subject.id = recruitment.subject_id
LEFT JOIN %s AS contact ON subject.id = contact.subject_id
LEFT JOIN %s AS screen ON subject.id = screen.subject_id
LEFT JOIN %s AS visits ON subject.id = visits.subject_id    
WHERE
    recruitment.subject_id = $1
    AND contact.subject_id = $1
    AND screen.subject_id = $1
    AND visits.subject_id = $1   
ORDER BY
    subject.id;
`, subjectTablename, recruitmentTableName, contactsTablename, subjectScreenTableName, scoreBblTablename)

type participantClient struct {
	DBClient domain.DBAccessor
}

func NewParticipantClient(msc domain.DBAccessor) domain.ParticipantAccessor {
	return participantClient{
		DBClient: msc,
	}
}

func (a participantClient) ReadByID(id int64) (domain.Participant, error) {
	participant := domain.Participant{}

	err := a.DBClient.DB().Get(&participant, participantQueryByID, id)

	return participant, err
}
