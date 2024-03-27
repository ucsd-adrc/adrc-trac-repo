package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

var participantQueryByID = fmt.Sprintf(`
SELECT
	subject.id,
    subject.adrcid,
    subject.initials,
	subject.regtry_id,
	subject.first_name,
	subject.last_name,
	subject.middle_name,
	subject.dob,
	(dod-dob)/365                        AS age,
	subject.dod,
	subject.demographic_country_origin AS subject_demographic_histanic_country_origin,
    subject.hispanic AS subject_demographic_hispanic,
    subject.education_level AS subject_demographic_education_level,
    subject.demographic_language_testing,
    subject.demographic_language_caregiver,
    recruitment.referral_source_combo AS recruitment_referral_source,
    recruitment.referral_is_nonprof_combo AS recruitment_referral_nonprof,
    recruitment.facilitating_program_combo AS facilitatingProgram,
    recruitment.initial_contact_date AS date_initial_contact,
    recruitment.referring_physician_name AS RefPhysician,
    recruitment.referral_comments AS recruitment_referral_comment,
    contact.contact_type AS subject_contact_address1_type,
    contact.relationship_with_subject AS subject_contact_type,
    contact.email_primary AS subject_contact_email_primary,
    contact.email_secondary AS subject_contact_email_secondary,
    contact.tel_home AS subject_contact_tel_home,
    contact.tel_work AS subject_contact_tel_work,
    contact.tel_mobile AS subject_contact_tel_mobile,
    contact.preferred_phone AS subject_contact_preferred_phone,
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
    screen.demographic_procedure_agree_consent_autopsy_signed,
    screen.demographic_procedure_agree_consent_imaging,
    screen.demographic_procedure_agree_consent_imaging_con,
    screen.demographic_procedure_agree_consent_imaging_note,
    screen.demographic_procedure_agree_lumbar_puncture,
    screen.demographic_procedure_agree_lumbar_puncture_con,
    screen.demographic_procedure_agree_consent_lumbar_puncture_note,
    screen.demographic_procedure_agree_consent_amyloid_imaging,
    screen.demographic_procedure_agree_consent_pet_note,
    screen.demographic_procedure_agree_consent_amyloid_imaging_con,
    screen.demographic_procedure_agree_experimental_medication,
    screen.demographic_agree_outside_contact,
    screen.demographic_consent_version_date,
    visits.drs,
    visits.moca,
    visits.mmse,
    visits.cdr_glob,
    visits.visit_date,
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
    visits.t_moca,
FROM
    tbl_subject %s AS subject
LEFT JOIN
    tbl_recruitment  %s AS recruitment ON subject.subject_id = recruitment.subject_id
LEFT JOIN
    tbl_subject_contacts %s AS contact ON subject.subject_id = contact.subject_id
LEFT JOIN
    tbl_subject_screen %s AS screen ON subject.subject_id = screen.subject_id
LEFT JOIN
    tbl_visits %s AS visits ON subject.subject_id = visits.subject_id    
WHERE
    subject.subject_id = $1
ORDER BY
    subject.subject_rec_id;
`, subjectTablename, contactsTablename, recruitmentTableName, subjectScreenTableName, scoreBblTablename)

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
