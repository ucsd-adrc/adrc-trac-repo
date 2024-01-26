package domain

import (
	"database/sql"
	"time"

	"github.com/go-chi/render"
)

type SubjectMedical struct {
	ID           int64          `tbl:"tbl_subject_screen" json:"id" validate:"isdefault"`
	CreateDate   time.Time      `tbl:"tbl_subject_screen" json:"create_date" validate:"omitempty"`
	CreateBy     sql.NullString `tbl:"tbl_subject_screen" json:"create_by" validate:"omitempty"`
	SubjectID    int64          `tbl:"tbl_subject_screen" json:"subject_id" validate:"required"`
	Stroke       sql.NullString `tbl:"tbl_subject_screen" json:"ms_stroke"`
	StrokeMemo   sql.NullString `tbl:"tbl_subject_screen" json:"ms_stroke_memo"`
	Cancer       sql.NullString `tbl:"tbl_subject_screen" json:"ms_cancer"`
	CancerMemo   sql.NullString `tbl:"tbl_subject_screen" json:"ms_cancer_memo"`
	Diabetes     sql.NullString `tbl:"tbl_subject_screen" json:"ms_diabetes_insulindep"`
	HeadTrauma   sql.NullString `tbl:"tbl_subject_screen" json:"ms_headtraum_wloss"`
	TraumaMemo   sql.NullString `tbl:"tbl_subject_screen" json:"ms_trauma_comment"`
	PsychDx      sql.NullString `tbl:"tbl_subject_screen" json:"ms_psychiatric_dx"`
	PsychDxMemo  sql.NullString `tbl:"tbl_subject_screen" json:"ms_psychiatric_dx_memo"`
	DemenDx      sql.NullString `tbl:"tbl_subject_screen" json:"ms_dementia_dx"`
	DemenDxMemo  sql.NullString `tbl:"tbl_subject_screen" json:"ms_dementia_dx_memo"`
	MciDx        sql.NullString `tbl:"tbl_subject_screen" json:"ms_mci_dx"`
	MciDxMemo    sql.NullString `tbl:"tbl_subject_screen" json:"ms_mci_dx_memo"`
	LumbarCon    sql.NullString `tbl:"tbl_subject" json:"procedure_agree_lumbar_puncture_con" validate:"omitempty"`
	LumbarNote   sql.NullString `tbl:"tbl_subject" json:"procedure_agree_consent_lumbar_puncture_note" validate:"omitempty"`
	ImagingCon   sql.NullString `tbl:"tbl_subject" json:"procedure_agree_consent_imaging_con" validate:"omitempty"`
	ImagingNote  sql.NullString `tbl:"tbl_subject" json:"procedure_agree_consent_imaging_note" validate:"omitempty"`
	PetCon       sql.NullString `tbl:"tbl_subject" json:"procedure_agree_consent_amyloid_imaging_con" validate:"omitempty"`
	PetNote      sql.NullString `tbl:"tbl_subject" json:"procedure_agree_consent_pet_note" validate:"omitempty"`
	AdModify     sql.NullString `tbl:"tbl_subject_screen" json:"ad_disease_modifying"`
	AdModifyMemo sql.NullString `tbl:"tbl_subject_screen" json:"ad_disease_modifying_memo"`
	AdSympt      sql.NullString `tbl:"tbl_subject_screen" json:"ad_symptomatic"`
	AdSymptMemo  sql.NullString `tbl:"tbl_subject_screen" json:"ad_symptomatic_memo"`
	FamHxAd      sql.NullString `tbl:"tbl_subject_screen" json:"ms_famhxad"`
	AdHxMemo     sql.NullString `tbl:"tbl_subject_screen" json:"adhx_comment"`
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
