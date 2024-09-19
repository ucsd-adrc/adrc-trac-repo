package domain

import (
	"github.com/go-chi/render"
)

type DWS struct {
	ID                                                  int64      `json:"id" validate:"isdefault"`
	Initials                                            string     `json:"initials" validate:"isdefault"`
	DateOfBirth                                         NullDate   `json:"dob" validate:"omitempty"`
	DOD                                                 NullDate   `json:"dod" validate:"omitempty"`
	Age                                                 NullInt64  `json:"age"`
	YrInStudyLast                                       NullInt64  `json:"yr_in_study"`
	ExamDate                                            NullDate   `json:"exam_date"`
	LastPsychDate                                       NullDate   `json:"last_psych_date"`
	LastDiagnosis                                       NullString `json:"last_diagnosis"`
	Status                                              NullString `json:"status"`
	StatusDescription                                   NullString `json:"status_description"`
	Coordinator                                         NullString `json:"coordinator"`
	RecruitmentReferral                                 NullString `json:"recruitment_referral"`
	AgreeToMRI                                          NullString `json:"agree_to_mri"`
	LastMRI                                             NullDate   `json:"last_mri"`
	ContraMRI                                           NullString `json:"contra_mri"`
	AgreeToLP                                           NullString `json:"agree_to_lp"`
	LastLP                                              NullDate   `json:"last_lp"`
	ContraLP                                            NullString `json:"contra_lp"`
	AgreeToPETAmy                                       NullString `json:"agree_to_pet_amy"`
	AgreeToPETTau                                       NullString `json:"agree_to_pet_tau"`
	LastPETAmy                                          NullDate   `json:"last_pet_amy"`
	LastPETTau                                          NullDate   `json:"last_pet_tau"`
	ContraPETAmy                                        NullString `json:"contra_pet_amy"`
	ContraPETTau                                        NullString `json:"contra_pet_tau"`
	AgreeAutopsy                                        NullString `json:"consent_autopsy"`
	Imagingnote                                         NullString `json:"demographic_procedure_agree_consent_imaging_note"`
	Puncturenote                                        NullString `json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	PetAmynote                                          NullString `json:"pet_amy_note"`
	PetTaunote                                          NullString `json:"pet_tau_note"`
	Demographic_procedure_agree_consent_amyloid_imaging NullString `json:"demographic_procedure_agree_consent_amyloid_imaging"`
	Demographic_procedure_agree_lumbar_puncture         NullString `json:"demographic_procedure_agree_lumbar_puncture"`
	Demographic_procedure_agree_consent_imaging         NullString `json:"demographic_procedure_agree_consent_imaging"`
	LPProtoTitle                                        NullString `json:"lp_protocol_title"`
	MRIProtoTitle                                       NullString `json:"mri_protocol_title"`
	AmyProtoTitle                                       NullString `json:"pet_amy_protocol_title"`
	TauProtoTitle                                       NullString `json:"pet_tau_protocol_title"`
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
