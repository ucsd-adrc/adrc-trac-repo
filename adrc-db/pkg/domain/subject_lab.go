package domain

import (
	"database/sql"
	"time"

	"github.com/go-chi/render"
)

type SubjectLab struct {
	ID         int64          `json:"id" validate:"isdefault"`
	CreateDate time.Time      `json:"create_date" validate:"omitempty"`
	CreateBy   sql.NullString `json:"create_by" validate:"omitempty"`
	SubjectID  int64          `json:"subject_id" validate:"required"`
	ProtocolID sql.NullInt64  `json:"protocol_id" validate:"omitempty"`
}

type SubjectLabMri struct {
	SubjectLab
	MriScanAvailable   sql.NullString `json:"mri_scan_available"`
	MriDateScanned     NullDate       `json:"mri_date_scanned"  validate:"omitempty"`
	MriScannerType     sql.NullString `json:"mri_scanner_type"`
	MriScannerLocation sql.NullString `json:"mri_scanner_location"`
	VMRIAnalayzed      sql.NullInt64  `json:"vmri_analyzed"`
	MriNotes           sql.NullString `json:"mri_notes"`
}
type SubjectLabLp struct {
	SubjectLab
	LpDateScheduled      sql.NullString `json:"lp_date_scheduled" validate:"omitempty"`
	LpDateExtracted      NullDate       `json:"lp_date_extracted"  validate:"omitempty"`
	LpADRCVis            sql.NullInt64  `json:"lp_adrc_vis"`
	LpCCSExtracted       sql.NullInt64  `json:"lp_ccs_extracted"`
	LpCSFID              sql.NullString `json:"lp_csfid"`
	LpAnalyzed           sql.NullString `json:"lp_analyzed"`
	LpDateNCRADCollected sql.NullString `json:"lp_date_ncrad_collected" validate:"omitempty"`
	LpDateLocalLabSent   sql.NullString `json:"lp_date_local_lab_sent" validate:"omitempty"`
	LpNotes              sql.NullString `json:"lp_notes"`
	LpClinician          sql.NullString `json:"lp_clinician"`
}
type SubjectLabPet struct {
	SubjectLab
	PetDateScanned   NullDate       `json:"pet_date_scanned"  validate:"omitempty"`
	PetImageType     sql.NullString `json:"pet_image_type"`
	PetScanAvailable sql.NullString `json:"pet_scan_available"`
	PetAnalyzed      sql.NullString `json:"pet_analyzed"`
	PetNotes         sql.NullString `json:"pet_notes"`
	PetTracerType    sql.NullString `json:"pet_tracer_type"`
}
type SubjectLabPwv struct {
	SubjectLab
	PwvDate    NullDate       `json:"pwv_date"  validate:"omitempty"`
	PwvADRCVis sql.NullString `json:"pwv_adrcvis"`
	PwvNotes   sql.NullString `json:"pwv_notes"`
}

type SubjectLabAccessor[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv] interface {
	GetID(T) (int64, error)
	ReadBySubjectID(id int64) ([]T, error)
	ReadAll() ([]T, error)
	ReadRange(int64, int64) ([]T, int64, error)
	Create(subjectLab T) (int64, error)
	DeleteAll() error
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
