package domain

import (
	"github.com/go-chi/render"
)

type DWS struct {
	ID                  int64      `json:"id" validate:"isdefault"`
	Initials            string     `json:"initials" validate:"isdefault"`
	DateOfBirth         NullDate   `json:"dob" validate:"omitempty"`
	DOD                 NullDate   `json:"dod" validate:"omitempty"`
	Age                 NullInt64  `json:"age"`
	YrInStudyLast       NullInt64  `json:"yr_in_study"`
	ExamDate            NullDate   `json:"exam_date"`
	LastPsychDate       NullDate   `json:"last_psych_date"`
	LastDiagnosis       NullString `json:"last_diagnosis"`
	Status              NullString `json:"status"`
	StatusDescription   NullString `json:"status_description"`
	Coordinator         NullString `json:"coordinator"`
	RecruitmentReferral NullString `json:"recruitment_referral"`
	AgreeToMRI          NullString `json:"agree_to_mri"`
	LastMRI             NullDate   `json:"last_mri"`
	MRIProtocol         NullString `json:"mri_protocol"`
	ContraMRI           NullString `json:"contra_mri"`
	AgreeToLP           NullString `json:"agree_to_lp"`
	LastLP              NullDate   `json:"last_lp"`
	LPProtocol          NullString `json:"lp_protocol"`
	ContraLP            NullString `json:"contra_lp"`
	AgreeToPET          NullString `json:"agree_to_pet"`
	LastPET             NullDate   `json:"last_pet"`
	PETProtocol         NullString `json:"pet_protocol"`
	ContraPET           NullString `json:"contra_pet"`
	AgreeAutopsy        NullString `json:"consent_autopsy"`
}

type DWSAccessor interface {
	ReadByID(id int64) (DWS, error)
}

func GetDWSRenderer(Dwses []DWS) render.Renderer {
	return &getRenderer[DWS]{
		Data:           Dwses,
		HTTPStatusCode: 200,
	}
}
