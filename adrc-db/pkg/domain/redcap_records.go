package domain

import (
	"github.com/go-chi/render"
)

type RedcapRecords struct {
	ID                 int64      `tbl:"tbl_redcap_registry_records" json:"id" validate:"isdefault"`
	RecordId           int64      `tbl:"tbl_redcap_registry_records" json:"record_id" validate:"required"`
	LastModified       NullString `tbl:"tbl_redcap_registry_records" json:"last_modified" validate:"isdefault"`
	HowHear            NullString `tbl:"tbl_redcap_registry_records" json:"referral_source_combo"`
	PleaseSpecifyOther NullString `tbl:"tbl_redcap_registry_records" json:"please_specify_other"`
	Consent            NullString `tbl:"tbl_redcap_registry_records" json:"consent"`
	//HowHear                NullString `tbl:"tbl_recruitment" json:"referral_source_combo"`
	//PleaseSpecifyOther     NullString `tbl:"tbl_recruitment" json:"referral_source_other"`
	//Consent                NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo"`
	Newsletter             NullString `tbl:"tbl_redcap_registry_records" json:"newsletter"`
	NewsletterEmail        NullString `tbl:"tbl_redcap_registry_records" json:"newsletter_email"`
	EndSurvey              NullString `tbl:"tbl_redcap_registry_records" json:"end_survey"`
	FirstName              NullString `tbl:"tbl_redcap_registry_records" json:"first_name"`
	LastName               NullString `tbl:"tbl_redcap_registry_records" json:"last_name"`
	Email                  NullString `tbl:"tbl_redcap_registry_records" json:"email_primary"`
	PhoneNumber            NullString `tbl:"tbl_redcap_registry_records" json:"phone_primary"`
	PhoneType              NullString `tbl:"tbl_redcap_registry_records" json:"phone_primary_mobile"`
	Veteran                NullString `tbl:"tbl_redcap_registry_records" json:"veteran"`
	Latino                 NullString `tbl:"tbl_redcap_registry_records" json:"hispanic"`
	Sex                    NullString `tbl:"tbl_redcap_registry_records" json:"demographic_sex_at_birth"`
	BirthMonth             NullString `tbl:"tbl_redcap_registry_records" json:"dob"`
	MailingAddress         NullString `tbl:"tbl_redcap_registry_records" json:"address_street1"`
	Zip                    NullString `tbl:"tbl_redcap_registry_records" json:"address_zip"`
	StudyPartner           NullString `tbl:"tbl_redcap_registry_records" json:"demographic_study_partner"`
	PartnerName            NullString `tbl:"tbl_redcap_registry_records" json:"demographic_study_partner_adrc_long_id"`
	PartnerRelationship    NullString `tbl:"tbl_redcap_registry_records" json:"partner_relationship"`
	PartnerEmail           NullString `tbl:"tbl_redcap_registry_records" json:"partner_email"`
	PartnerNumber          NullString `tbl:"tbl_redcap_registry_records" json:"partner_number"`
	PrefPersContact        NullString `tbl:"tbl_redcap_registry_records" json:"pref_pers_contact"`
	AlzHistory             NullString `tbl:"tbl_redcap_registry_records" json:"ms_dementia_dx"`
	AlzDescription         NullString `tbl:"tbl_redcap_registry_records" json:"ms_dementia_dx_memo"`
	MmCondition            NullString `tbl:"tbl_redcap_registry_records" json:"mm_condition"`
	MmDescription          NullString `tbl:"tbl_redcap_registry_records" json:"mm_description"`
	MetalPacemaker         NullString `tbl:"tbl_redcap_registry_records" json:"metal_pacemaker"`
	Stroke                 NullString `tbl:"tbl_redcap_registry_records" json:"ms_stroke"`
	BloodThinner           NullString `tbl:"tbl_redcap_registry_records" json:"blood_thinner"`
	Insulin                NullString `tbl:"tbl_redcap_registry_records" json:"ms_diabetes_insulindep"`
	BrainScan              NullString `tbl:"tbl_redcap_registry_records" json:"ms_brainscan"`
	ParticipateOos         NullString `tbl:"tbl_redcap_registry_records" json:"participate_oos"`
	ClinicalTrials         NullString `tbl:"tbl_redcap_registry_records" json:"clinical_trials"`
	BloodDraw              NullString `tbl:"tbl_redcap_registry_records" json:"subject_demographic_procedure_agree_blood_draw"`
	MriScan                NullString `tbl:"tbl_redcap_registry_records" json:"procedure_agree_consent_imaging_con"`
	LumbarPuncture         NullString `tbl:"tbl_redcap_registry_records" json:"procedure_agree_lumbar_puncture_con"`
	PetScan                NullString `tbl:"tbl_redcap_registry_records" json:"procedure_agree_consent_amyloid_imaging_con"`
	BrainAutopsy           NullString `tbl:"tbl_redcap_registry_records" json:"require_brain_autopsy"`
	ShileyQuestionComplete NullString `tbl:"tbl_redcap_registry_records" json:"shileymarcos_adrc_registry_questionnaire_complete"`
	SubjectID              int64      `tbl:"tbl_redcap_registry_records" json:"subject_id" validate:"required"`
}

type RedcapRecordsTemplate struct {
	RedcapRecords
	SubjectID int64 `tbl:"tbl_redcap_registry_records" json:"subject_id" validate:"required"`
}
type RedcapRecordsIdentifier struct {
	ID         int64      `tbl:"tbl_redcap_registry_records" json:"id" validate:"isdefault"`
	RecordId   int64      `tbl:"tbl_redcap_registry_records" json:"record_id" validate:"required"`
	SubjectId  int64      `tbl:"tbl_redcap_registry_records" json:"subject_id" validate:"required"`
	FirstName  NullString `tbl:"tbl_redcap_registry_records" json:"first_name"`
	LastName   NullString `tbl:"tbl_redcap_registry_records" json:"last_name"`
	BirthMonth NullString `tbl:"tbl_redcap_registry_records" json:"birth_month"`
	BirthYear  NullString `tbl:"tbl_redcap_registry_records" json:"birth_year"`
}

type NewSubject struct {
	ID        int64      `json:"id" validate:"isdefault"`
	FirstName NullString `json:"first_name"`
	LastName  NullString `json:"last_name"`
	Dob       NullString `json:"dob"`
}

type LatestModifiedDate struct {
	LatestModified NullString `json:"latest_modified"`
}
type SubjectId struct {
	SubjId NullInt64 `json:"subject_id"`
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
