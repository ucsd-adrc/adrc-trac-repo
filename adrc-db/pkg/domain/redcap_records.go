package domain

import (
	"github.com/go-chi/render"
)

type RedcapRecordsTemplate struct {
	ID                 int64      `tbl:"tbl_redcap_registry_records" json:"id" validate:"isdefault"`
	RecordId           int64      `tbl:"tbl_redcap_registry_records" json:"record_id" validate:"required"`
	LastModified       NullString `tbl:"tbl_redcap_registry_records" json:"last_modified" validate:"isdefault"`
	HowHear            NullString `tbl:"tbl_redcap_registry_records" json:"how_hear"`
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
	Email                  NullString `tbl:"tbl_redcap_registry_records" json:"email"`
	PhoneNumber            NullString `tbl:"tbl_redcap_registry_records" json:"phone_number"`
	PhoneType              NullString `tbl:"tbl_redcap_registry_records" json:"phone_type"`
	Veteran                NullString `tbl:"tbl_redcap_registry_records" json:"veteran"`
	Latino                 NullString `tbl:"tbl_redcap_registry_records" json:"latino"`
	Sex                    NullString `tbl:"tbl_redcap_registry_records" json:"sex"`
	SpecifySex             NullString `tbl:"tbl_redcap_registry_records" json:"specify_sex"`
	BirthMonth             NullString `tbl:"tbl_redcap_registry_records" json:"birth_month"`
	BirthYear              NullString `tbl:"tbl_redcap_registry_records" json:"birth_year"`
	MailingAddress         NullString `tbl:"tbl_redcap_registry_records" json:"mailing_address"`
	Zip                    NullString `tbl:"tbl_redcap_registry_records" json:"zip"`
	StudyPartner           NullString `tbl:"tbl_redcap_registry_records" json:"study_partner"`
	PartnerName            NullString `tbl:"tbl_redcap_registry_records" json:"partner_name"`
	PartnerRelationship    NullString `tbl:"tbl_redcap_registry_records" json:"partner_relationship"`
	PartnerEmail           NullString `tbl:"tbl_redcap_registry_records" json:"partner_email"`
	PartnerNumber          NullString `tbl:"tbl_redcap_registry_records" json:"partner_number"`
	PrefPersContact        NullString `tbl:"tbl_redcap_registry_records" json:"pref_pers_contact"`
	AlzHistory             NullString `tbl:"tbl_redcap_registry_records" json:"alz_history"`
	AlzDescription         NullString `tbl:"tbl_redcap_registry_records" json:"alz_description"`
	MmCondition            NullString `tbl:"tbl_redcap_registry_records" json:"mm_condition"`
	MmDescription          NullString `tbl:"tbl_redcap_registry_records" json:"mm_description"`
	MetalPacemaker         NullString `tbl:"tbl_redcap_registry_records" json:"metal_pacemaker"`
	Stroke                 NullString `tbl:"tbl_redcap_registry_records" json:"stroke"`
	BloodThinner           NullString `tbl:"tbl_redcap_registry_records" json:"blood_thinner"`
	Insulin                NullString `tbl:"tbl_redcap_registry_records" json:"insulin"`
	BrainScan              NullString `tbl:"tbl_redcap_registry_records" json:"brain_scan"`
	ParticipateOos         NullString `tbl:"tbl_redcap_registry_records" json:"participate_oos"`
	ClinicalTrials         NullString `tbl:"tbl_redcap_registry_records" json:"clinical_trials"`
	BloodDraw              NullString `tbl:"tbl_redcap_registry_records" json:"blood_draw"`
	MriScan                NullString `tbl:"tbl_redcap_registry_records" json:"mri_scan"`
	LumbarPuncture         NullString `tbl:"tbl_redcap_registry_records" json:"lumbar_puncture"`
	PetScan                NullString `tbl:"tbl_redcap_registry_records" json:"pet_scan"`
	BrainAutopsy           NullString `tbl:"tbl_redcap_registry_records" json:"brain_autopsy"`
	ShileyQuestionComplete NullString `tbl:"tbl_redcap_registry_records" json:"shileymarcos_adrc_registry_questionnaire_complete"`
}

type RedcapRecords struct {
	RedcapRecordsTemplate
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
