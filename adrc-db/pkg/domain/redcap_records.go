package domain

import (
	"github.com/go-chi/render"
)

// struct for unmarshaling registry records from Redcap (also used to insert some data into db)
// "omitspace" is a new validation tag for ignoring valid NullString with "" as value (only works in redcap endpoint)
type RedcapRecords struct {
	ID                     int64        `tbl:"tbl_redcap_registry_records" json:"id" validate:"isdefault"`
	RecordID               int64        `tbl:"tbl_redcap_registry_records" json:"record_id" validate:"required"`
	LastModified           NullString   `tbl:"tbl_redcap_registry_records" json:"last_modified" validate:"isdefault"`
	ReferralSource         NullString   `tbl:"tbl_recruitment" json:"referral_source_combo"`
	ReferralSourceNonProf  NullString   `tbl:"tbl_recruitment" json:"referral_is_nonprof_combo"`
	ReferralSourceOther    NullString   `json:"referral_source_combo_other"`
	ReferralComment        NullString   `tbl:"tbl_recruitment" json:"referral_comments"`
	Status                 NullString   `json:"status"`
	NewsletterEmail        NullString   `tbl:"tbl_redcap_registry_records" json:"newsletter_email" validate:"omitspace"`
	Newsletter             NullString   `tbl:"tbl_redcap_registry_records" json:"newsletter"`
	EndSurvey              NullString   `tbl:"tbl_redcap_registry_records" json:"end_survey"`
	FirstName              NullString   `json:"first_name"`
	MiddleName             NullString   `json:"middle_name"`
	LastName               NullString   `json:"last_name"`
	Email                  NullString   `json:"email_primary"`
	EmailConsent           NullString   `json:"consent_email"`
	PhoneNumber            NullString   `json:"phone_primary"`
	PhoneMobile            NullString   `json:"phone_primary_mobile"`
	PhoneConsent           NullString   `json:"consent_phone"`
	Veteran                NullString   `tbl:"tbl_subject" json:"veteran" validate:"omitspace"`
	Hispanic               NullString   `tbl:"tbl_subject" json:"hispanic" validate:"omitspace"`
	Dob                    NullString   `json:"dob"`
	MailingAddress         NullString   `json:"address_street1"`
	Zip                    NullString   `json:"address_zip"`
	StudyPartner           NullString   `tbl:"tbl_subject" json:"demographic_study_partner" validate:"omitspace"`
	PartnerFirstName       NullString   `json:"study_partner_fn"`
	PartnerMiddleName      NullString   `json:"study_partner_mn"`
	PartnerLastName        NullString   `json:"study_partner_ln"`
	PartnerRelationship    NullString   `json:"partner_relationship"`
	PartnerEmail           NullString   `json:"partner_email"`
	PartnerEmailConsent    NullString   `json:"consent_email_partner"`
	PartnerNumber          NullString   `json:"partner_number"`
	PartnerPhoneMobile     NullString   `json:"consent_phone_partner"`
	PrefPersContact1       NullString   `json:"pref_pers_contact___1"`
	PrefPersContact2       NullString   `json:"pref_pers_contact___2"`
	AlzDecline             NullString   `json:"ms_dementia_decline_dx"`
	AlzHistory             NullString   `tbl:"tbl_subject_screen" json:"ms_famhxad" validate:"omitspace"`
	AlzDescription         NullString   `tbl:"tbl_subject_screen" json:"adhx_comment" validate:"omitspace"`
	MetalPacemaker         NullString   `json:"metal_pacemaker"`
	Stroke                 NullString   `tbl:"tbl_subject_screen" json:"ms_stroke" validate:"omitspace"`
	Cancer                 NullString   `tbl:"tbl_subject_screen" json:"ms_cancer" validate:"omitspace"`
	Insulin                NullString   `tbl:"tbl_subject_screen" json:"ms_diabetes_insulindep" validate:"omitspace"`
	HeadTraum              NullString   `tbl:"tbl_subject_screen" json:"ms_headtraum_wloss" validate:"omitspace"`
	PsychiatricDx          NullString   `tbl:"tbl_subject_screen" json:"ms_psychiatric_dx" validate:"omitspace"`
	MCI                    NullString   `tbl:"tbl_subject_screen" json:"ms_mci_dx" validate:"omitspace"`
	Dementia               NullString   `tbl:"tbl_subject_screen" json:"ms_dementia_dx" validate:"omitspace"`
	ClinicalImpression     NullString   `json:"neuro_dx"`
	BloodThinner           NullString   `json:"blood_thinner"`
	ParticipateOos         NullString   `json:"participate_oos"`
	ClinicalTrials         NullString   `tbl:"tbl_subject" json:"demographic_procedure_agree_experimental_medication" validate:"omitspace"`
	MriScan                NullString   `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging" validate:"omitspace"`
	LumbarPuncture         NullString   `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture" validate:"omitspace"`
	PetScan                NullString   `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_imaging" validate:"omitspace"`
	BrainAutopsy           NullString   `tbl:"tbl_subject" json:"demographic_procedure_consent_autopsy" validate:"omitspace"`
	CompleteTime           NullDateTime `json:"complete_time"`
	ShileyQuestionComplete NullString   `tbl:"tbl_redcap_registry_records" json:"shileymarcos_adrc_registry_questionnaire_complete"`
	SubjectID              int64        `tbl:"tbl_redcap_registry_records" json:"subject_id" validate:"required"`
}

type RedcapNewsletter struct {
	RecordID               int64      `tbl:"tbl_redcap_registry_records" json:"record_id"`
	NewsletterEmail        NullString `tbl:"tbl_redcap_registry_records" json:"newsletter_email"`
	Newsletter             NullString `tbl:"tbl_redcap_registry_records" json:"newsletter"`
	ShileyQuestionComplete NullString `tbl:"tbl_redcap_registry_records" json:"shileymarcos_adrc_registry_questionnaire_complete"`
	SubjectID              int64      `tbl:"tbl_redcap_registry_records" json:"subject_id"`
}

// struct for retrieving corresponding subject id for record
type RedcapIdentifier struct {
	ID         int64      `tbl:"tbl_subject" json:"id" validate:"isdefault"`
	FirstName  NullString `tbl:"tbl_subject" json:"first_name"`
	MiddleName NullString `tbl:"tbl_subject" json:"middle_name"`
	LastName   NullString `tbl:"tbl_subject" json:"last_name"`
	Dob        NullString `tbl:"tbl_subject" json:"dob"`
	Email      NullString `tbl:"tbl_subject" json:"email_primary"`
}

// struct for inserting new visit entry
type RedcapVisits struct {
	SubjectID               int64        `tbl:"tbl_visits" json:"subject_id"`
	Source                  NullString   `tbl:"tbl_visits" json:"source_protocol"`
	VisitDate               NullDateTime `tbl:"tbl_visits" json:"visit_date"`
	SubjectiveComplaint     NullString   `tbl:"tbl_visits" json:"contact_memory_prob"`
	SubjectiveComplaintDate NullDateTime `tbl:"tbl_visits" json:"contact_memory_prob_onset_yr" validate:"omitspace"`
	ClinicalImpression      NullString   `tbl:"tbl_visits" json:"neuro_dx"`
	ClinicalImpressionDate  NullDateTime `tbl:"tbl_visits" json:"neuro_date" validate:"omitspace"`
}

// struct for inserting informant contact data, procedure data, and status
type InformantProcNotesStatus struct {
	SubjectID           int64         `tbl:"tbl_subject_contacts" json:"subject_id" validate:"required"`
	ContactType         string        `tbl:"tbl_subject_contacts" json:"contact_type" validate:"required"`
	PartnerFirstName    NullString    `tbl:"tbl_subject_contacts" json:"first_name" validate:"omitspace"`
	PartnerMiddleName   NullString    `tbl:"tbl_subject_contacts" json:"middle_name" validate:"omitspace"`
	PartnerLastName     NullString    `tbl:"tbl_subject_contacts" json:"last_name" validate:"omitspace"`
	PartnerRelationship NullString    `tbl:"tbl_subject_contacts" json:"relationship_with_subject" validate:"omitspace"`
	PartnerEmail        NullString    `tbl:"tbl_subject_contacts" json:"email_primary" validate:"omitspace"`
	PartnerEmailConsent NullBool      `tbl:"tbl_subject_contacts" json:"include_in_email_blasts" validate:"omitempty"`
	PartnerNumber       NullString    `tbl:"tbl_subject_contacts" json:"phone_primary" validate:"omitspace"`
	PartnerPhoneMobile  NullBool      `tbl:"tbl_subject_contacts" json:"phone_primary_mobile" validate:"omitempty"`
	PrefPersContact     NullString    `tbl:"tbl_subject_contacts" json:"agree_contact_for_scheduling_combo" validate:"omitspace"`
	Pacemaker           NullString    `tbl:"tbl_subject" json:"mri_contraindicat_pacemaker" validate:"omitspace"`
	BloodThinner        NullString    `tbl:"tbl_subject" json:"lp_med_conflcit_clot" validate:"omitspace"`
	Race                NullStringArr `tbl:"tbl_subject" json:"demographic_race" validate:"omitspace"`
	ProtocolID          NullInt64     `tbl:"tbl_subject_referred" json:"protocol_id"`
	Status              NullString    `tbl:"tbl_subject_referred" json:"subject_referred_status_combo" validate:"omitspace"`
	ReferralSource      NullString    `tbl:"tbl_subject_referred" json:"referral_source_combo"`
}

// struct for inserting subject contact data and status
type SubjectContactsStatus struct {
	SubjectID       int64      `tbl:"tbl_subject_contacts" json:"subject_id" validate:"required"`
	ContactType     string     `tbl:"tbl_subject_contacts" json:"contact_type" validate:"required"`
	FirstName       NullString `tbl:"tbl_subject_contacts" json:"first_name" validate:"omitspace"`
	LastName        NullString `tbl:"tbl_subject_contacts" json:"last_name" validate:"omitspace"`
	Email           NullString `tbl:"tbl_subject_contacts" json:"email_primary" validate:"omitspace"`
	EmailConsent    NullBool   `tbl:"tbl_subject_contacts" json:"include_in_email_blasts" validate:"omitempty"`
	PhoneNumber     NullString `tbl:"tbl_subject_contacts" json:"phone_primary" validate:"omitspace"`
	PhoneMobile     NullBool   `tbl:"tbl_subject_contacts" json:"phone_primary_mobile" validate:"omitempty"`
	MailingAddress  NullString `tbl:"tbl_subject_contacts" json:"address_street1" validate:"omitspace"`
	Zip             NullString `tbl:"tbl_subject_contacts" json:"address_zip" validate:"omitspace"`
	PrefPersContact NullString `tbl:"tbl_subject_contacts" json:"agree_contact_for_scheduling_combo" validate:"omitspace"`
	ProtocolID      int64      `tbl:"tbl_subject_referred" json:"protocol_id"`
	Status          NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo" validate:"omitspace"`
	ReferralSource  NullString `tbl:"tbl_subject_referred" json:"referral_source_combo"`
}

// struct for retrieving registry records data in db
type RedcapRecordsFromDb struct {
	ID                     int64         `json:"id" validate:"isdefault"`
	RecordID               int64         `json:"record_id" validate:"required"`
	LastModified           NullString    `json:"last_modified" validate:"isdefault"`
	ReferralSource         NullString    `json:"referral_source_combo"`
	ReferralComment        NullString    `json:"referral_comments"`
	Status                 NullString    `json:"status"`
	NewsletterEmail        NullString    `json:"newsletter_email"`
	Newsletter             NullString    `json:"newsletter"`
	EndSurvey              NullString    `json:"end_survey"`
	FirstName              NullString    `json:"first_name"`
	LastName               NullString    `json:"last_name"`
	Email                  NullString    `json:"email_primary"`
	EmailConsent           NullBool      `json:"consent_email"`
	PhoneNumber            NullString    `json:"phone_primary"`
	PhoneMobile            NullBool      `json:"phone_primary_mobile"`
	PhoneConsent           NullString    `json:"consent_phone"`
	PrefContactParticipant NullString    `json:"prefer_contact_participant"`
	Veteran                NullString    `json:"veteran"`
	Hispanic               NullString    `json:"hispanic"`
	Race                   NullStringArr `tbl:"tbl_subject" json:"demographic_race"`
	Dob                    NullString    `json:"dob"`
	MailingAddress         NullString    `json:"address_street1"`
	Zip                    NullString    `json:"address_zip"`
	StudyPartner           NullString    `json:"demographic_study_partner"`
	PartnerFirstName       NullString    `json:"study_partner_fn"`
	PartnerMiddleName      NullString    `json:"study_partner_mn"`
	PartnerLastName        NullString    `json:"study_partner_ln"`
	PartnerRelationship    NullString    `json:"partner_relationship"`
	PartnerEmail           NullString    `json:"partner_email"`
	PartnerEmailConsent    NullBool      `json:"consent_email_partner"`
	PartnerNumber          NullString    `json:"partner_number"`
	PartnerPhoneMobile     NullBool      `json:"study_partner_phone_mobile"`
	PartnerPhoneConsent    NullString    `json:"consent_phone_partner"`
	PrefContactPartner     NullString    `json:"prefer_contact_partner"`
	AlzHistory             NullString    `json:"ms_famhxad"`
	AlzDecline             NullString    `json:"ms_dementia_decline_dx"`
	AlzDescription         NullString    `json:"adhx_comment"`
	MetalPacemaker         NullString    `json:"metal_pacemaker"`
	MetalPacemakerNote     NullString    `json:"metal_pacemaker_note"`
	Stroke                 NullString    `json:"ms_stroke"`
	Cancer                 NullString    `json:"ms_cancer"`
	Insulin                NullString    `json:"ms_diabetes_insulindep"`
	HeadTraum              NullString    `json:"ms_headtraum_wloss"`
	PsychiatricDx          NullString    `json:"ms_psychiatric_dx"`
	MCI                    NullString    `json:"ms_mci_dx"`
	Dementia               NullString    `json:"ms_dementia_dx"`
	ClinicalImpression     NullString    `json:"neuro_dx"`
	BloodThinner           NullString    `json:"blood_thinner"`
	BloodThinnerNote       NullString    `json:"blood_thinner_note"`
	ParticipateOos         NullString    `json:"participate_oos"`
	ClinicalTrials         NullString    `json:"demographic_procedure_agree_experimental_medication"`
	MriScan                NullString    `json:"demographic_procedure_agree_consent_imaging"`
	LumbarPuncture         NullString    `json:"demographic_procedure_agree_lumbar_puncture"`
	PetScan                NullString    `json:"demographic_procedure_agree_consent_pet_imaging"`
	PetScanCon             NullString    `json:"demographic_procedure_agree_consent_pet_imaging_con"`
	PetScanNote            NullString    `json:"demographic_procedure_agree_consent_pet_note"`
	BrainAutopsy           NullString    `json:"demographic_procedure_consent_autopsy"`
	ShileyQuestionComplete NullString    `json:"shileymarcos_adrc_registry_questionnaire_complete"`
	SubjectID              int64         `json:"subject_id" validate:"required"`
}

type RedcapRecordsAccessor interface {
	GetDBRecords() ([]RedcapRecordsFromDb, error)
	GetDBRecord(subject_id int64) (RedcapRecordsFromDb, error)
	InsertRegistryRecords(redcapRecords []RedcapRecords) ([]RedcapRecordsFromDb, []int64, error)
	IngestRecords() ([]RedcapRecordsFromDb, error)
}

func GetRedcapRecordsRenderer(redcapRecords []RedcapRecordsFromDb) render.Renderer {
	return &getRenderer[RedcapRecordsFromDb]{
		Data:           redcapRecords,
		HTTPStatusCode: 200,
	}
}
