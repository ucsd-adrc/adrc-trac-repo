package domain

import (
	"github.com/go-chi/render"
)

type DWS struct {
	ID                    int64      `json:"id" validate:"isdefault"`
	AdrcLongId            NullInt64  `json:"adrc_long_id"`
	Initials              string     `json:"initials" validate:"isdefault"`
	DateOfBirth           NullDate   `json:"dob" validate:"omitempty"`
	DOD                   NullDate   `json:"dod" validate:"omitempty"`
	Age                   NullInt64  `json:"age"`
	Gender                NullString `json:"demographic_gender"`
	EducationYears        NullInt64  `json:"education_level"`
	LanguageOfTesting     NullString `json:"demographic_language_testing"`
	Veteran               NullString `json:"veteran"`
	Occupation            NullString `json:"subject_occupation"`
	AgreeToSurrogate      NullString `json:"demographic_agree_consent_surrogate_signed"`
	InformantRelationship NullString `json:"relationship_with_subject"`
	YrInStudyLast         NullInt64  `json:"yr_in_study"`
	ExamDate              NullDate   `json:"exam_date"`
	LastPsychDate         NullDate   `json:"last_psych_date"`
	LastDiagnosis         NullString `json:"last_diagnosis"`
	Status                NullString `json:"status"`
	StatusDescription     NullString `json:"status_description"`
	Coordinator           NullString `json:"coordinator"`
	RecruitmentReferral   NullString `json:"recruitment_referral"`
	AgreeToMRI            NullString `json:"agree_to_mri"`
	LastMRI               NullDate   `json:"last_mri"`
	ContraMRI             NullString `json:"contra_mri"`
	AgreeToLP             NullString `json:"agree_to_lp"`
	LastLP                NullDate   `json:"last_lp"`
	ContraLP              NullString `json:"contra_lp"`
	AgreeToPET            NullString `json:"agree_to_pet"`
	LastPETAmy            NullDate   `json:"last_pet_amy"`
	LastPETTau            NullDate   `json:"last_pet_tau"`
	ContraPET             NullString `json:"contra_pet"`
	AgreeAutopsy          NullString `json:"consent_autopsy"`
	Imagingnote           NullString `json:"demographic_procedure_agree_consent_imaging_note"`
	Puncturenote          NullString `json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	Petnote               NullString `json:"demographic_procedure_agree_consent_pet_note"`
	LPProtoTitle          NullString `json:"lp_protocol_title"`
	MRIProtoTitle         NullString `json:"mri_protocol_title"`
	AmyProtoTitle         NullString `json:"pet_amy_protocol_title"`
	TauProtoTitle         NullString `json:"pet_tau_protocol_title"`
}

type DWSSubjectReferred struct {
	ProtocolID  NullInt64  `tbl:"tbl_subject_referred" json:"protocol_id" validate:"omitempty"`
	StatusDate  NullDate   `tbl:"tbl_subject_referred" json:"subject_referred_status_date" validate:"omitempty"`
	StatusCombo NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo" validate:"omitempty"`
}

type DWSAccessor interface {
	ReadByID(id int64) (DWS, error)
	FetchDWSSubjectReferred(id int64) ([]DWSSubjectReferred, error)
}

func GetSUBDWSRenderer(Sub_Dws []DWSSubjectReferred) render.Renderer {
	return &getRenderer[DWSSubjectReferred]{
		Data:           Sub_Dws,
		HTTPStatusCode: 200,
	}
}

func GetDWSRenderer(Dwses []DWS) render.Renderer {
	return &getRenderer[DWS]{
		Data:           Dwses,
		HTTPStatusCode: 200,
	}
}
