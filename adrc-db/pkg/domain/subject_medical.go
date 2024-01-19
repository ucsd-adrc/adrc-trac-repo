package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectMedical struct {
	ID           int64     `json:"id" validate:"isdefault"`
	SubjectID    int64     `json:"subject_id" validate:"required"`
	CreateDate   time.Time `json:"create_date" validate:"omitempty"`
	CreateBy     string    `json:"create_by" validate:"omitempty"`
	Stroke       string    `json:"ms_stroke"`
	StrokeMemo   string    `json:"ms_stroke_memo"`
	Cancer       string    `json:"ms_cancer"`
	CancerMemo   string    `json:"ms_cancer_memo"`
	Diabetes     string    `json:"ms_diabetes_insulindep"`
	HeadTrauma   string    `json:"ms_headtraum_wloss"`
	TraumaMemo   string    `json:"ms_trauma_comment"`
	PsychDx      string    `json:"ms_psychiatric_dx"`
	PsychDxMemo  string    `json:"ms_psychiatric_dx_memo"`
	DemenDx      string    `json:"ms_dementia_dx"`
	DemenDxMemo  string    `json:"ms_dementia_dx_memo"`
	MciDx        string    `json:"ms_mci_dx"`
	MciDxMemo    string    `json:"ms_mci_dx_memo"`
	LumbarCon    string    `json:"procedure_agree_lumbar_puncture_con"`
	LumbarNote   string    `json:"procedure_agree_consent_lumbar_puncture_note"`
	ImagingCon   string    `json:"procedure_agree_consent_imaging_con"`
	ImagingNote  string    `json:"procedure_agree_consent_imaging_note"`
	PetCon       string    `json:"procedure_agree_consent_amyloid_imaging_con"`
	PetNote      string    `json:"procedure_agree_consent_pet_note"`
	AdModify     string    `json:"ad_disease_modifying"`
	AdModifyMemo string    `json:"ad_disease_modifying_memo"`
	AdSympt      string    `json:"ad_symptomatic"`
	AdSymptMemo  string    `json:"ad_symptomatic_memo"`
	FamHxAd      string    `json:"ms_famhxad"`
	AdHxMemo     string    `json:"adhx_comment"`
}

type SubjectMedicalAccessor interface {
	ReadBySubjectID(id int64) ([]SubjectMedical, error)
	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
	Update(id int64, subjectmedical SubjectMedical, fields []string) (SubjectMedical, error)
	Create(subjectmedical SubjectMedical) (int64, error)
	DeleteByID(id int64) error
}

func GetSubjectMedicalRenderer(subjectmedical []SubjectMedical) render.Renderer {
	return &getRenderer[SubjectMedical]{
		Data:           subjectmedical,
		HTTPStatusCode: 200,
	}
}

func PostSubjectMedicalRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteSubjectMedicalRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}

func PatchSubjectMedicalRenderer(subjectmedical SubjectMedical) render.Renderer {
	return &patchRenderer[SubjectMedical]{
		Data:           subjectmedical,
		HTTPStatusCode: 200,
	}
}
