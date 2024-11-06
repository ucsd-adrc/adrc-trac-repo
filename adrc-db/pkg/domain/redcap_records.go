package domain

import (
	"github.com/go-chi/render"
)

type RedcapRecords struct {
	ID                  int64      `tbl:"tbl_redcap_registry_records" json:"id" validate:"isdefault"`
	RecordId            int64      `tbl:"tbl_redcap_registry_records" json:"record_id" validate:"required"`
	LastModified        NullString `tbl:"tbl_redcap_registry_records" json:"last_modified" validate:"isdefault"`
	ReferralSource      NullString `json:"referral_source_combo"`
	ReferralSourceOther NullString `json:"referral_source_combo_other"`
	Status              NullString `json:"status"`
	//HowHear                NullString `tbl:"tbl_recruitment" json:"referral_source_combo"`
	//PleaseSpecifyOther     NullString `tbl:"tbl_recruitment" json:"referral_source_other"`
	//Consent                NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo"`
	NewsletterEmail        NullString `tbl:"tbl_redcap_registry_records" json:"newsletter_email"`
	Newsletter             NullString `tbl:"tbl_redcap_registry_records" json:"newsletter"`
	EndSurvey              NullString `tbl:"tbl_redcap_registry_records" json:"end_survey"`
	FirstName              NullString `tbl:"tbl_redcap_registry_records" json:"first_name"`
	LastName               NullString `tbl:"tbl_redcap_registry_records" json:"last_name"`
	Email                  NullString `tbl:"tbl_redcap_registry_records" json:"email_primary"`
	EmailConsent           NullString `json:"consent_email"`
	PhoneNumber            NullString `tbl:"tbl_redcap_registry_records" json:"phone_primary"`
	PhoneMobile            NullString `tbl:"tbl_redcap_registry_records" json:"phone_primary_mobile"`
	PhoneConsent           NullString `json:"consent_phone"`
	Veteran                NullString `tbl:"tbl_redcap_registry_records" json:"veteran"`
	Latino                 NullString `tbl:"tbl_redcap_registry_records" json:"hispanic"`
	Dob                    NullString `json:"dob"`
	MailingAddress         NullString `tbl:"tbl_redcap_registry_records" json:"address_street1"`
	Zip                    NullString `tbl:"tbl_redcap_registry_records" json:"address_zip"`
	StudyPartner           NullString `json:"demographic_study_partner"`
	PartnerFirstName       NullString `json:"study_partner_fn"`
	PartnerMiddleName      NullString `json:"study_partner_mn"`
	PartnerLastName        NullString `json:"study_partner_ln"`
	PartnerRelationship    NullString `json:"partner_relationship"`
	PartnerEmail           NullString `json:"partner_email"`
	PartnerEmailConsent    NullString `json:"consent_email_partner"`
	PartnerNumber          NullString `json:"partner_number"`
	PartnerPhoneMobile     NullString `json:"study_partner_phone_mobile"`
	PartnerPhoneConsent    NullString `json:"consent_phone_partner"`
	PrefPersContact1       NullString `json:"pref_pers_contact__1"`
	PrefPersContact2       NullString `json:"pref_pers_contact__2"`
	AlzHistory             NullString `tbl:"tbl_redcap_registry_records" json:"ms_dementia_dx"`
	AlzDescription         NullString `tbl:"tbl_redcap_registry_records" json:"ms_dementia_dx_memo"`
	MetalPacemaker         NullString `json:"metal_pacemaker"`
	Stroke                 NullString `tbl:"tbl_redcap_registry_records" json:"ms_stroke"`
	Cancer                 NullString `tbl:"tbl_redcap_registry_records" json:"ms_cancer"`
	Insulin                NullString `tbl:"tbl_redcap_registry_records" json:"ms_diabetes_insulindep"`
	HeadTraum              NullString `tbl:"tbl_redcap_registry_records" json:"ms_headinjury"`
	PsychiatricDx          NullString `tbl:"tbl_redcap_registry_records" json:"ms_diagnosis"`
	MCI                    NullString `tbl:"tbl_redcap_registry_records" json:"ms_mci"`
	BloodThinner           NullString `json:"blood_thinner"`
	ParticipateOos         NullString `json:"participate_oos"`
	ClinicalTrials         NullString `tbl:"tbl_redcap_registry_records" json:"clinical_trials"`
	MriScan                NullString `tbl:"tbl_redcap_registry_records" json:"procedure_agree_consent_imaging_con"`
	LumbarPuncture         NullString `tbl:"tbl_redcap_registry_records" json:"procedure_agree_lumbar_puncture_con"`
	PetScan                NullString `tbl:"tbl_redcap_registry_records" json:"procedure_agree_consent_amyloid_imaging_con"`
	BrainAutopsy           NullString `tbl:"tbl_redcap_registry_records" json:"require_brain_autopsy"`
	ShileyQuestionComplete NullString `tbl:"tbl_redcap_registry_records" json:"shileymarcos_adrc_registry_questionnaire_complete"`
	SubjectID              int64      `tbl:"tbl_redcap_registry_records" json:"subject_id" validate:"required"`
}
type RedcapIdentifier struct {
	ID         int64      `tbl:"tbl_subject" json:"id" validate:"isdefault"`
	FirstName  NullString `tbl:"tbl_subject" json:"first_name"`
	MiddleName NullString `tbl:"tbl_subject" json:"middle_name"`
	LastName   NullString `tbl:"tbl_subject" json:"last_name"`
	Dob        NullString `tbl:"tbl_subject" json:"dob"`
}

type RedcapInformantInfo struct {
	ID                  int64      `tbl:"tbl_subject_contacts" json:"id" validate:"isdefault"`
	SubjectID           int64      `tbl:"tbl_subject_contacts" json:"subject_id" validate:"required"`
	ContactType         string     `tbl:"tbl_subject_contacts" json:"contact_type"`
	PartnerFirstName    NullString `tbl:"tbl_subject_contacts" json:"first_name"`
	PartnerMiddleName   NullString `tbl:"tbl_subject_contacts" json:"middle_name"`
	PartnerLastName     NullString `tbl:"tbl_subject_contacts" json:"last_name"`
	PartnerRelationship NullString `tbl:"tbl_subject_contacts" json:"relationship_with_subject"`
	PartnerEmail        NullString `tbl:"tbl_subject_contacts" json:"email_primary"`
	PartnerEmailConsent NullBool   `tbl:"tbl_subject_contacts" json:"include_in_email_blasts"`
	PartnerNumber       NullString `tbl:"tbl_subject_contacts" json:"phone_primary"`
	PartnerPhoneMobile  NullBool   `tbl:"tbl_subject_contacts" json:"phone_primary_mobile"`
}
type SubjectId struct {
	SubjId NullInt64 `json:"subject_id"`
}

type LastModifiedDate struct {
	ModDate NullString `json:"latest_modified"`
}

type RedcapRecordsAccessor interface {
	GetRecords() ([]RedcapRecords, error)
	IngestRecords() ([]RedcapRecords, error)
}

func GetRedcapRecordsRenderer(redcapRecords []RedcapRecords) render.Renderer {
	return &getRenderer[RedcapRecords]{
		Data:           redcapRecords,
		HTTPStatusCode: 200,
	}
}
