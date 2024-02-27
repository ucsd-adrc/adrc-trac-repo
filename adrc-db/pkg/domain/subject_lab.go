package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectLab struct {
	ID         int64      `json:"id" validate:"isdefault"`
	CreateDate time.Time  `json:"create_date" validate:"omitempty"`
	CreateBy   NullString `json:"create_by" validate:"omitempty"`
	SubjectID  int64      `json:"subject_id" validate:"required"` // "required" tag not upheld
	ProtocolID NullInt64  `json:"protocol_id" validate:"omitempty"`
}

type SubjectLabMri struct {
	SubjectLab
	MriScanAvailable   NullString `tbl:"tbl_subject_lab_mri" json:"mri_scan_available"`
	MriDateScanned     NullDate   `tbl:"tbl_subject_lab_mri" json:"mri_date_scanned"  validate:"omitempty"`
	MriScannerType     NullString `tbl:"tbl_subject_lab_mri" json:"mri_scanner_type"`
	MriScannerLocation NullString `tbl:"tbl_subject_lab_mri" json:"mri_scanner_location"`
	VMRIAnalayzed      NullInt64  `tbl:"tbl_subject_lab_mri" json:"vmri_analyzed"`
	MriNotes           NullString `tbl:"tbl_subject_lab_mri" json:"mri_notes"`
}
type SubjectLabLp struct {
	SubjectLab
	LpDateScheduled      NullString `tbl:"tbl_subject_lab_lp" json:"lp_date_scheduled" validate:"omitempty"`
	LpDateExtracted      NullDate   `tbl:"tbl_subject_lab_lp" json:"lp_date_extracted"  validate:"omitempty"`
	LpADRCVis            NullInt64  `tbl:"tbl_subject_lab_lp" json:"lp_adrc_vis"`
	LpCCSExtracted       NullInt64  `tbl:"tbl_subject_lab_lp" json:"lp_ccs_extracted"`
	LpCSFID              NullString `tbl:"tbl_subject_lab_lp" json:"lp_csfid"`
	LpAnalyzed           NullString `tbl:"tbl_subject_lab_lp" json:"lp_analyzed"`
	LpDateNCRADCollected NullString `tbl:"tbl_subject_lab_lp" json:"lp_date_ncrad_collected" validate:"omitempty"`
	LpDateNCRADSent      NullString `tbl:"tbl_subject_lab_lp" json:"lp_date_NCRAD_sent"`
	LpDateLocalLabSent   NullString `tbl:"tbl_subject_lab_lp" json:"lp_date_local_lab_sent" validate:"omitempty"`
	LpNotes              NullString `tbl:"tbl_subject_lab_lp" json:"lp_notes"`
	LpClinician          NullString `tbl:"tbl_subject_lab_lp" json:"lp_clinician"`
}
type SubjectLabPet struct {
	SubjectLab
	PetDateScanned   NullDate   `tbl:"tbl_subject_lab_amyloid" json:"pet_date_scanned"  validate:"omitempty"`
	PetImageType     NullString `tbl:"tbl_subject_lab_amyloid" json:"pet_image_type"`
	PetScanAvailable NullString `tbl:"tbl_subject_lab_amyloid" json:"pet_scan_available"`
	PetAnalyzed      NullString `tbl:"tbl_subject_lab_amyloid" json:"pet_analyzed"`
	PetNotes         NullString `tbl:"tbl_subject_lab_amyloid" json:"pet_notes"`
	PetTracerType    NullString `tbl:"tbl_subject_lab_amyloid" json:"pet_tracer_type"`
}
type SubjectLabPwv struct {
	SubjectLab
	PwvDate    NullDate   `tbl:"tbl_subject_lab_pwv" json:"pwv_date"  validate:"omitempty"`
	PwvADRCVis NullString `tbl:"tbl_subject_lab_pwv" json:"pwv_adrcvis"`
	PwvStatus  NullString `tbl:"tbl_subject_lab_pwv" json:"pwv_status"`
	PwvNotes   NullString `tbl:"tbl_subject_lab_pwv" json:"pwv_notes"`
}

type SubjectLabAccessor[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv] interface {
	GetSubjectLabPtr(*T) (*SubjectLab, error)
	ReadBySubjectID(id int64) ([]T, error)
	ReadAll() ([]T, error)
	ReadRange(int64, int64) ([]T, int64, error)
	Create(subjectLab T) (int64, error)
	DeleteAll() error
	Update(id int64, subjectLab *T, fields []string) (T, error)
	DeleteByID(id int64) error
}

func GetSubjectLabRenderer[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv](subjectLabs []T) render.Renderer {
	return &getRenderer[T]{
		Data:           subjectLabs,
		HTTPStatusCode: 200,
	}
}

func GetSubjectLabRangeRenderer[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv](subjectLabs []T, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[T]{
		Data:           subjectLabs,
		Offset:         offset,
		Total:          total,
		HTTPStatusCode: 200,
	}
}

func PostSubjectLabRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func PatchSubjectLabRenderer[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv](subjectLab T) render.Renderer {
	return &patchRenderer[T]{
		HTTPStatusCode: 200,
		Data:           subjectLab,
	}
}

func DeleteSubjectLabRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
