package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectMedical struct {
	ID           int64      `tbl:"tbl_subject_screen" json:"id" validate:"isdefault"`
	CreateDate   time.Time  `tbl:"tbl_subject_screen" json:"create_date" validate:"omitempty"`
	CreateBy     NullString `tbl:"tbl_subject_screen" json:"create_by" validate:"omitempty"`
	SubjectID    int64      `tbl:"tbl_subject_screen" json:"subject_id" validate:"required"`
	Stroke       NullString `tbl:"tbl_subject_screen" json:"ms_stroke"`
	StrokeMemo   NullString `tbl:"tbl_subject_screen" json:"ms_stroke_memo"`
	Cancer       NullString `tbl:"tbl_subject_screen" json:"ms_cancer"`
	CancerMemo   NullString `tbl:"tbl_subject_screen" json:"ms_cancer_memo"`
	Diabetes     NullString `tbl:"tbl_subject_screen" json:"ms_diabetes_insulindep"`
	HeadTrauma   NullString `tbl:"tbl_subject_screen" json:"ms_headtraum_wloss"`
	TraumaMemo   NullString `tbl:"tbl_subject_screen" json:"ms_trauma_comment"`
	PsychDx      NullString `tbl:"tbl_subject_screen" json:"ms_psychiatric_dx"`
	PsychDxMemo  NullString `tbl:"tbl_subject_screen" json:"ms_psychiatric_dx_memo"`
	DemenDx      NullString `tbl:"tbl_subject_screen" json:"ms_dementia_dx"`
	DemenDxMemo  NullString `tbl:"tbl_subject_screen" json:"ms_dementia_dx_memo"`
	MciDx        NullString `tbl:"tbl_subject_screen" json:"ms_mci_dx"`
	MciDxMemo    NullString `tbl:"tbl_subject_screen" json:"ms_mci_dx_memo"`
	LumbarCon    NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture_con" validate:"omitempty"`
	LumbarNote   NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_lumbar_puncture_note" validate:"omitempty"`
	ImagingCon   NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_con" validate:"omitempty"`
	ImagingNote  NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_note" validate:"omitempty"`
	PetCon       NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_imaging_con" validate:"omitempty"`
	PetNote      NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_note" validate:"omitempty"`
	AdModify     NullString `tbl:"tbl_subject_screen" json:"ad_disease_modifying"`
	AdModifyMemo NullString `tbl:"tbl_subject_screen" json:"ad_disease_modifying_memo"`
	AdSympt      NullString `tbl:"tbl_subject_screen" json:"ad_symptomatic"`
	AdSymptMemo  NullString `tbl:"tbl_subject_screen" json:"ad_symptomatic_memo"`
	FamHxAd      NullString `tbl:"tbl_subject_screen" json:"ms_famhxad"`
	AdHxMemo     NullString `tbl:"tbl_subject_screen" json:"adhx_comment"`
}

type SubjectMedicalAccessor interface {
	ReadBySubjectID(id int64) ([]SubjectMedical, error)

	GetMaxSubjectID() (int64, error)
	GetTableCount() (int64, error)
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
