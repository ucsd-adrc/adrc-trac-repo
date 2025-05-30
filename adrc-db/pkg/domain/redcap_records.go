package domain

import (
	"github.com/go-chi/render"
)

// struct for unmarshaling registry records from Redcap (also used to insert some data into db)
type RedcapRecords struct {
	ID                     int64      `tbl:"tbl_redcap_registry_records" json:"id" validate:"isdefault"`
	RecordID               int64      `tbl:"tbl_redcap_registry_records" json:"record_id" validate:"required"`
	LastModified           NullString `tbl:"tbl_redcap_registry_records" json:"last_modified" validate:"isdefault"`
	ReferralSource         NullString `tbl:"tbl_recruitment" json:"referral_source_combo"`
	ReferralSourceOther    NullString `json:"referral_source_combo_other"`
	ReferralComment        NullString `tbl:"tbl_recruitment" json:"referral_comments"`
	Status                 NullString `json:"status"`
	NewsletterEmail        NullString `tbl:"tbl_redcap_registry_records" json:"newsletter_email"`
	Newsletter             NullString `tbl:"tbl_redcap_registry_records" json:"newsletter"`
	EndSurvey              NullString `tbl:"tbl_redcap_registry_records" json:"end_survey"`
	FirstName              NullString `json:"first_name"`
	MiddleName             NullString `json:"middle_name"`
	LastName               NullString `json:"last_name"`
	Email                  NullString `json:"email_primary"`
	EmailConsent           NullString `json:"consent_email"`
	PhoneNumber            NullString `json:"phone_primary"`
	PhoneMobile            NullString `json:"phone_primary_mobile"`
	PhoneConsent           NullString `json:"consent_phone"`
	Veteran                NullString `tbl:"tbl_subject" json:"veteran"`
	Hispanic               NullString `tbl:"tbl_subject" json:"hispanic"`
	Dob                    NullString `json:"dob"`
	MailingAddress         NullString `json:"address_street1"`
	Zip                    NullString `json:"address_zip"`
	StudyPartner           NullString `tbl:"tbl_subject" json:"demographic_study_partner"`
	PartnerFirstName       NullString `json:"study_partner_fn"`
	PartnerMiddleName      NullString `json:"study_partner_mn"`
	PartnerLastName        NullString `json:"study_partner_ln"`
	PartnerRelationship    NullString `json:"partner_relationship"`
	PartnerEmail           NullString `json:"partner_email"`
	PartnerEmailConsent    NullString `json:"consent_email_partner"`
	PartnerNumber          NullString `json:"partner_number"`
	PartnerPhoneMobile     NullString `json:"study_partner_phone_mobile"`
	PartnerPhoneConsent    NullString `json:"consent_phone_partner"`
	PrefPersContact1       NullString `json:"pref_pers_contact___1"`
	PrefPersContact2       NullString `json:"pref_pers_contact___2"`
	AlzDecline             NullString `json:"ms_dementia_decline_dx"`
	AlzHistory             NullString `tbl:"tbl_subject_screen" json:"ms_famhxad"`
	AlzDescription         NullString `tbl:"tbl_subject_screen" json:"adhx_comment"`
	MetalPacemaker         NullString `json:"metal_pacemaker"`
	Stroke                 NullString `tbl:"tbl_subject_screen" json:"ms_stroke"`
	Cancer                 NullString `tbl:"tbl_subject_screen" json:"ms_cancer"`
	Insulin                NullString `tbl:"tbl_subject_screen" json:"ms_diabetes_insulindep"`
	HeadTraum              NullString `tbl:"tbl_subject_screen" json:"ms_headtraum_wloss"`
	PsychiatricDx          NullString `tbl:"tbl_subject_screen" json:"ms_psychiatric_dx"`
	MCI                    NullString `tbl:"tbl_subject_screen" json:"ms_mci_dx"`
	Dementia               NullString `tbl:"tbl_subject_screen" json:"ms_dementia_dx"`
	ClinicalImpression     NullString `json:"neuro_dx"`
	BloodThinner           NullString `json:"blood_thinner"`
	ParticipateOos         NullString `json:"participate_oos"`
	ClinicalTrials         NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_experimental_medication"`
	MriScan                NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging"`
	LumbarPuncture         NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture"`
	PetScan                NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_imaging"`
	BrainAutopsy           NullString `tbl:"tbl_subject" json:"demographic_procedure_consent_autopsy"`
	ShileyQuestionComplete NullString `tbl:"tbl_redcap_registry_records" json:"shileymarcos_adrc_registry_questionnaire_complete"`
	SubjectID              int64      `tbl:"tbl_redcap_registry_records" json:"subject_id" validate:"required"`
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
	SubjectID          int64      `tbl:"tbl_visits" json:"subject_id"`
	Source             NullString `tbl:"tbl_visits" json:"source_protocol"`
	AlzDecline         NullString `tbl:"tbl_visits" json:"contact_memory_prob"`
	ClinicalImpression NullString `tbl:"tbl_visits" json:"neuro_dx"`
}

// struct for inserting informant contact data, procedure data, and status
type InformantProcNotesStatus struct {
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
	PrefPersContact     NullString `tbl:"tbl_subject_contacts" json:"agree_contact_for_scheduling_combo"`
	ImagingCon          NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_con"`
	ImagingNote         NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_note"`
	LPCon               NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture_con"`
	LPNote              NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	ProtocolID          NullInt64  `tbl:"tbl_subject_referred" json:"protocol_id" validate:"omitempty"`
	Status              NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo" validate:"omitempty"`
}

// struct for inserting subject contact data and status
type SubjectContactsStatus struct {
	SubjectID       int64      `tbl:"tbl_subject_contacts" json:"subject_id" validate:"required"`
	ContactType     string     `tbl:"tbl_subject_contacts" json:"contact_type"`
	FirstName       NullString `tbl:"tbl_subject_contacts" json:"first_name"`
	LastName        NullString `tbl:"tbl_subject_contacts" json:"last_name"`
	Email           NullString `tbl:"tbl_subject_contacts" json:"email_primary"`
	EmailConsent    NullBool   `tbl:"tbl_subject_contacts" json:"include_in_email_blasts"`
	PhoneNumber     NullString `tbl:"tbl_subject_contacts" json:"phone_primary"`
	PhoneMobile     NullBool   `tbl:"tbl_subject_contacts" json:"phone_primary_mobile"`
	MailingAddress  NullString `tbl:"tbl_subject_contacts" json:"address_street1"`
	Zip             NullString `tbl:"tbl_subject_contacts" json:"address_zip"`
	PrefPersContact NullString `tbl:"tbl_subject_contacts" json:"agree_contact_for_scheduling_combo"`
	ProtocolID      int64      `tbl:"tbl_subject_referred" json:"protocol_id"`
	Status          NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo"`
}

// struct for retrieving registry records data in db
type RedcapRecordsFromDb struct {
	ID                     int64      `json:"id" validate:"isdefault"`
	RecordID               int64      `json:"record_id" validate:"required"`
	LastModified           NullString `json:"last_modified" validate:"isdefault"`
	ReferralSource         NullString `json:"referral_source_combo"`
	ReferralComment        NullString `json:"referral_comments"`
	Status                 NullString `json:"status"`
	NewsletterEmail        NullString `json:"newsletter_email"`
	Newsletter             NullString `json:"newsletter"`
	EndSurvey              NullString `json:"end_survey"`
	FirstName              NullString `json:"first_name"`
	LastName               NullString `json:"last_name"`
	Email                  NullString `json:"email_primary"`
	EmailConsent           NullBool   `json:"consent_email"`
	PhoneNumber            NullString `json:"phone_primary"`
	PhoneMobile            NullBool   `json:"phone_primary_mobile"`
	PhoneConsent           NullString `json:"consent_phone"`
	PrefPersContact1       NullString `json:"prefer_contact_participant"`
	Veteran                NullString `json:"veteran"`
	Hispanic               NullString `json:"hispanic"`
	Dob                    NullString `json:"dob"`
	MailingAddress         NullString `json:"address_street1"`
	Zip                    NullString `json:"address_zip"`
	StudyPartner           NullString `json:"demographic_study_partner"`
	PartnerFirstName       NullString `json:"study_partner_fn"`
	PartnerMiddleName      NullString `json:"study_partner_mn"`
	PartnerLastName        NullString `json:"study_partner_ln"`
	PartnerRelationship    NullString `json:"partner_relationship"`
	PartnerEmail           NullString `json:"partner_email"`
	PartnerEmailConsent    NullBool   `json:"consent_email_partner"`
	PartnerNumber          NullString `json:"partner_number"`
	PartnerPhoneMobile     NullBool   `json:"study_partner_phone_mobile"`
	PartnerPhoneConsent    NullString `json:"consent_phone_partner"`
	PrefPersContact2       NullString `json:"prefer_contact_partner"`
	AlzHistory             NullString `json:"ms_famhxad"`
	AlzDecline             NullString `json:"ms_dementia_decline_dx"`
	AlzDescription         NullString `json:"adhx_comment"`
	MetalPacemaker         NullString `json:"metal_pacemaker"`
	MetalPacemakerNote     NullString `json:"metal_pacemaker_note"`
	Stroke                 NullString `json:"ms_stroke"`
	Cancer                 NullString `json:"ms_cancer"`
	Insulin                NullString `json:"ms_diabetes_insulindep"`
	HeadTraum              NullString `json:"ms_headtraum_wloss"`
	PsychiatricDx          NullString `json:"ms_psychiatric_dx"`
	MCI                    NullString `json:"ms_mci_dx"`
	Dementia               NullString `json:"ms_dementia_dx"`
	ClinicalImpression     NullString `json:"neuro_dx"`
	BloodThinner           NullString `json:"blood_thinner"`
	BloodThinnerNote       NullString `json:"blood_thinner_note"`
	ParticipateOos         NullString `json:"participate_oos"`
	ClinicalTrials         NullString `json:"demographic_procedure_agree_experimental_medication"`
	MriScan                NullString `json:"demographic_procedure_agree_consent_imaging"`
	LumbarPuncture         NullString `json:"demographic_procedure_agree_lumbar_puncture"`
	PetScan                NullString `json:"demographic_procedure_agree_consent_pet_imaging"`
	PetScanCon             NullString `json:"demographic_procedure_agree_consent_pet_imaging_con"`
	PetScanNote            NullString `json:"demographic_procedure_agree_consent_pet_note"`
	BrainAutopsy           NullString `json:"demographic_procedure_consent_autopsy"`
	ShileyQuestionComplete NullString `json:"shileymarcos_adrc_registry_questionnaire_complete"`
	SubjectID              int64      `json:"subject_id" validate:"required"`
}

// struct for unmarshaling screening records from Redcap
type RedcapScreeningRecords struct {
	RecordID            int64      `json:"record_id" validate:"required"`
	LastModified        NullString `json:"last_modified" validate:"isdefault"`
	AdrcId              NullString `json:"id_num"`
	Examiner            NullString `json:"examiner"`
	VisitDate           NullString `json:"visit_date"`
	VisitNumber         NullString `json:"visit_number"`
	ContactMoreStudies  NullString `json:"contact_more_studies"`
	Birthday            NullString `json:"subject_birthdate"`
	Pacemaker           NullString `json:"have_pacemaker"`
	PacemakerYes        NullString `json:"yes_pacemaker"`
	MetalHead           NullString `json:"metal_head"`
	MetalHeadYes        NullString `json:"metal_head_yes"`
	MetalEyes           NullString `json:"metal_eyes"`
	MetalImplants       NullString `json:"implanted_metal_devices"`
	MetalImplantsYes    NullString `json:"yes_metal_implants"`
	MetalDental         NullString `json:"metal_dental"`
	BoneSurg            NullString `json:"bone_joint_surg"`
	WeightReq           NullString `json:"weight_req"`
	Pregnant            NullString `json:"pregnant"`
	Claustrophobia      NullString `json:"claustrophobia"`
	ProbLaying          NullString `json:"med_prob_laying"`
	ProbLayingYes       NullString `json:"yes_laying_pain"`
	Iud                 NullString `json:"iud"`
	SurgVessels         NullString `json:"surgey_vessels"`
	SurgVesselsYes      NullString `json:"yes_surgery_vessels"`
	MetalBody           NullString `json:"metal_body"`
	MetalBodyYes        NullString `json:"yes_metal_body"`
	Pierce              NullString `json:"unremove_pierce"`
	PierceYes           NullString `json:"yes_unremove_pierce"`
	CSFShunt            NullString `json:"cerebrospinal_shunt"`
	Tattoo              NullString `json:"tattoo_dyes"`
	TattooYes           NullString `json:"yes_tats_dyes"`
	PrevSurg            NullString `json:"prev_surgery"`
	SurgDate            NullString `json:"surgery_date"`
	SurgDetails         NullString `json:"surgery_details"`
	MedconMri           NullString `json:"medcon_mri"`
	MedconMriYes        NullString `json:"yes_medcon_mri"`
	AsthmaAllergy       NullString `json:"asthma_allergies"`
	AsthmaAllergyYes    NullString `json:"yes_asthma_allergies"`
	TransdermalPatch    NullString `json:"transdermal_patch"`
	TransdermalPatchYes NullString `json:"yes_trans_patch"`
	HearAidsDentures    NullString `json:"hear_aids_dentures"`
	HeadInjuries        NullString `json:"head_injuries"`
	MedInfrClot         NullString `json:"med_conflcit_clot"`
	DisInfrClot         NullString `json:"disease_conflcit_clot"`
	NeuroProblems       NullString `json:"neurological_problems"`
	AllergyLla          NullString `json:"allergy_lla"`
	HistRad             NullString `json:"hist_rad_therapy"`
	RecentPetScan       NullString `json:"recent_pet_scan"`
	Signature           NullString `json:"signature"`
	ScreeningComplete   NullString `json:"mri_lumbar_puncture_pet_advanced_screening_complete"`
	SubjectID           int64      `json:"subject_id" validate:"required"`
}

// struct for inserting processed screening records data
type ProcedureNoteCon struct {
	SubjectId NullInt64  `tbl:"tbl_redcap_screening_records" json:"subject_id" validate:"required"`
	AdrcId    NullInt64  `tbl:"tbl_redcap_screening_records" json:"adrc_long_id" validate:"required"`
	LpNote    NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	LpCon     NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture_con"`
	MriNote   NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_note"`
	MriCon    NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_con"`
	PetNote   NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_note"`
	PetCon    NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_imaging_con"`
	RecordID  NullInt64  `tbl:"tbl_redcap_screening_records" json:"record_id"`
}

type RedcapRecordsAccessor interface {
	GetRecords() ([]RedcapRecords, error)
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
