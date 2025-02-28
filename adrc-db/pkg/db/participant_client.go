package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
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
    contact_p.p_agree_contact,
    contact_p.p_email_primary,
    contact_p.p_email_secondary,
    contact_p.p_phone_primary,
	contact_p.p_phone_primary_mobile,
	contact_p.p_phone_alt,
	contact_p.p_phone_alt_mobile,
    contact_i.i_agree_contact,
    contact_i.i_email_primary,
    contact_i.i_email_secondary,
    contact_i.i_phone_primary,
	contact_i.i_phone_primary_mobile,
	contact_i.i_phone_alt,
	contact_i.i_phone_alt_mobile,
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
    subject.demographic_procedure_agree_consent_pet_imaging,
    subject.demographic_procedure_agree_consent_pet_note,
    subject.demographic_procedure_agree_consent_pet_imaging_con,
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
    visits.contact_memory_prob_onset_yr,
    visits.contact_memory_prob,
    visits.cog_comment,
    visits.moca_mis,
    visits.t_moca
FROM %s AS subject
LEFT JOIN %s AS recruitment ON subject.id = recruitment.subject_id
LEFT JOIN %s AS contact ON subject.id = contact.subject_id
LEFT JOIN (
    SELECT
        subject_id,
        agree_contact_for_scheduling_combo AS p_agree_contact,
        email_primary AS p_email_primary,
        email_secondary AS p_email_secondary,
        phone_primary AS p_phone_primary,
        phone_primary_mobile AS p_phone_primary_mobile,
        phone_alt AS p_phone_alt,
        phone_alt_mobile AS p_phone_alt_mobile
    FROM tbl_subject_contacts
    WHERE tbl_subject_contacts.contact_type = 'Subject'
) AS contact_p ON subject.id = contact_p.subject_id
LEFT JOIN (
    SELECT
        subject_id,
        agree_contact_for_scheduling_combo AS i_agree_contact,
        email_primary AS i_email_primary,
        email_secondary AS i_email_secondary,
        phone_primary AS i_phone_primary,
        phone_primary_mobile AS i_phone_primary_mobile,
        phone_alt AS i_phone_alt,
        phone_alt_mobile AS i_phone_alt_mobile
    FROM tbl_subject_contacts
    WHERE tbl_subject_contacts.contact_type = 'Informant'
) AS contact_i ON subject.id = contact_i.subject_id
LEFT JOIN %s AS screen ON subject.id = screen.subject_id
LEFT JOIN %s AS visits ON subject.id = visits.subject_id    
WHERE
    subject.id = $1  
ORDER BY
    visits.create_date DESC, visits.visit_date DESC NULLS LAST;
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
	logger.DBLogger.Info("Start", "service", "participantClient", "function", "participantClient.ReadByID")

	participant := domain.Participant{}

	err := a.DBClient.DB().Get(&participant, participantQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on participantClient.DBClient.DB.Get()", slog.Group(
			"params",
			"participant", &participant,
			"participantQueryByID", participantQueryByID,
			"id", id), "error", err.Error(), "service", "participantClient", "function", "participantClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "participantClient", "function", "participantClient.ReadByID")

	return participant, err
}
