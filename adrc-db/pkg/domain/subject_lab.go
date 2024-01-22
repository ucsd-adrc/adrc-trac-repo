package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectLab struct {
	ID                   int64     `json:"id" validate:"isdefault"`
	SubjectRecID         int64     `json:"subject_rec_id"`
	CreateDate           time.Time `json:"create_date" validate:"omitempty"`
	CreateBy             string    `json:"create_by" validate:"omitempty"`
	LPProtocolRecID      int64     `json:"lp_protocol_rec_id"`
	LpDateScheduled      string    `json:"lp_date_scheduled"`
	LpDateExtracted      NullDate  `json:"lp_date_extracted"  validate:"omitempty"`
	LpADRCVis            int64     `json:"lp_adrc_vis"`
	LpCCSExtracted       int64     `json:"lp_ccs_extracted"`
	LpCSFID              string    `json:"lp_csfid"`
	LpAnalyzed           string    `json:"lp_analyzed"`
	LpDateNCRADCollected string    `json:"lp_date_ncrad_collected"`
	LpDateLocalLabSent   string    `json:"lp_date_local_lab_sent"`
	LpNotes              string    `json:"lp_notes"`
	LpClinician          string    `json:"lp_clinician"`
	MriProtocolRecID     int64     `json:"mri_protocol_rec_id"`
	MriDateScanned       NullDate  `json:"mri_date_scanned"  validate:"omitempty"`
	MriScannerType       string    `json:"mri_scanner_type"`
	MriScannerLocation   string    `json:"mri_scanner_location"`
	VMRIAnalayzed        int64     `json:"vmri_analyzed"`
	MriNotes             string    `json:"mri_notes"`
	PwvProtocolRecID     int64     `json:"pwv_protocol_rec_id"`
	PwvDate              NullDate  `json:"pwv_date"  validate:"omitempty"`
	PwvADRCVis           string    `json:"pwv_adrcvis"`
	PwvNotes             string    `json:"pwv_notes"`
	PetProtocolRecID     int64     `json:"pet_protocol_rec_id"`
	PetDateScanned       NullDate  `json:"pet_date_scanned"  validate:"omitempty"`
	PetImageType         string    `json:"pet_image_type"`
	PetScanAvailable     string    `json:"pet_scan_available"`
	PetAnalyzed          string    `json:"pet_analyzed"`
	PetNotes             string    `json:"pet_notes"`
	PetTracerType        string    `json:"pet_tracer_type"`
}

type SubjectLabAccessor interface {
	ReadByID(id int64) ([]SubjectLab, error)
	ReadAll() ([]SubjectLab, error)
	ReadRange(int64, int64) ([]SubjectLab, int64, error)
	Create(subjectLab SubjectLab) (int64, error)
	DeleteAll() error
}

func GetSubjectLabRenderer(subjectLabs []SubjectLab) render.Renderer {
	return &getRenderer[SubjectLab]{
		Data:           subjectLabs,
		HTTPStatusCode: 200,
	}
}

func GetSubjectLabRangeRenderer(subjectLabs []SubjectLab, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[SubjectLab]{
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

func PatchSubjectLabRenderer(subjectLab SubjectLab) render.Renderer {
	return &patchRenderer[SubjectLab]{
		HTTPStatusCode: 200,
		Data:           subjectLab,
	}
}

func DeleteSubjectLabRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
