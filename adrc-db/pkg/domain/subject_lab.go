package domain

import (
	"github.com/go-chi/render"
)

type SubjectLab struct {
	ID         int64     `json:"id" validate:"isdefault"`
	SubjectID  int64     `json:"subject_id" validate:"omitempty"`
	ProtocolID NullInt64 `json:"protocol_id" validate:"omitempty"`
}

type SubjectLabMri struct {
	SubjectLab
	SubjectID            int64      `tbl:"tbl_subject_lab_mri" json:"subject_id" validate:"omitempty"`
	ProtocolID           NullInt64  `tbl:"tbl_subject_lab_mri" json:"protocol_id" validate:"omitempty"`
	ScheduledDate        NullDate   `tbl:"tbl_subject_lab_mri" json:"scheduled_date" validate:"omitempty"`
	ScanAvailable        NullString `tbl:"tbl_subject_lab_mri" json:"scan_available"`
	ScannedDate          NullDate   `tbl:"tbl_subject_lab_mri" json:"scanned_date"  validate:"omitempty"`
	ComboScannnerType    NullString `tbl:"tbl_subject_lab_mri" json:"combo_scanner_type"`
	ComboScannerLocation NullString `tbl:"tbl_subject_lab_mri" json:"combo_scanner_location"`
	VMRIAnalayzed        NullString `tbl:"tbl_subject_lab_mri" json:"vmri_analyzed"`
	Notes                NullString `tbl:"tbl_subject_lab_mri" json:"notes"`
}
type SubjectLabLp struct {
	SubjectLab
	SubjectID          int64      `tbl:"tbl_subject_lab_lp" json:"subject_id" validate:"omitempty"`
	ProtocolID         NullInt64  `tbl:"tbl_subject_lab_lp" json:"protocol_id" validate:"omitempty"`
	ScheduledDate      NullDate   `tbl:"tbl_subject_lab_lp" json:"scheduled_date" validate:"omitempty"`
	ExtractedDate      NullDate   `tbl:"tbl_subject_lab_lp" json:"extracted_date"  validate:"omitempty"`
	ADRCVisit          NullInt64  `tbl:"tbl_subject_lab_lp" json:"adrc_visit"`
	CCSExtracted       NullInt64  `tbl:"tbl_subject_lab_lp" json:"ccs_extracted"`
	CSFSID             NullString `tbl:"tbl_subject_lab_lp" json:"csf_sid"`
	Analyzed           NullString `tbl:"tbl_subject_lab_lp" json:"analyzed"`
	NCRADCollectedDate NullDate   `tbl:"tbl_subject_lab_lp" json:"ncrad_collected_date" validate:"omitempty"`
	NCRADSentDate      NullDate   `tbl:"tbl_subject_lab_lp" json:"ncrad_sent_date"`
	LocalLabSendDate   NullDate   `tbl:"tbl_subject_lab_lp" json:"local_lab_send_date" validate:"omitempty"`
	Notes              NullString `tbl:"tbl_subject_lab_lp" json:"notes"`
	Clinician          NullString `tbl:"tbl_subject_lab_lp" json:"clinician"`
}
type SubjectLabPet struct {
	SubjectLab
	SubjectID          int64      `tbl:"tbl_subject_lab_amyloid" json:"subject_id" validate:"omitempty"`
	ProtocolID         NullInt64  `tbl:"tbl_subject_lab_amyloid" json:"protocol_id" validate:"omitempty"`
	ScheduledDate      NullDate   `tbl:"tbl_subject_lab_amyloid" json:"scheduled_date" validate:"omitempty"`
	ScannedDate        NullDate   `tbl:"tbl_subject_lab_amyloid" json:"scanned_date"  validate:"omitempty"`
	ComboPetImageType  NullString `tbl:"tbl_subject_lab_amyloid" json:"combo_pet_image_type"`
	ComboScanAvailable NullString `tbl:"tbl_subject_lab_amyloid" json:"combo_scan_available"`
	ComboScanAnalyzed  NullString `tbl:"tbl_subject_lab_amyloid" json:"combo_scan_analyzed"`
	Notes              NullString `tbl:"tbl_subject_lab_amyloid" json:"notes"`
}
type SubjectLabPwv struct {
	SubjectLab
	SubjectID  int64      `tbl:"tbl_subject_lab_pwv" json:"subject_id" validate:"omitempty"`
	ProtocolID NullInt64  `tbl:"tbl_subject_lab_pwv" json:"protocol_id" validate:"omitempty"`
	TestDate   NullDate   `tbl:"tbl_subject_lab_pwv" json:"test_date"  validate:"omitempty"`
	ADRCVisit  NullInt64  `tbl:"tbl_subject_lab_pwv" json:"adrc_visit"`
	Notes      NullString `tbl:"tbl_subject_lab_pwv" json:"notes"`
}
type SubjectLabSkin struct {
	SubjectLab
	SubjectID  int64      `tbl:"tbl_subject_lab_skin" json:"subject_id" validate:"omitempty"`
	ProtocolID NullInt64  `tbl:"tbl_subject_lab_skin" json:"protocol_id" validate:"omitempty"`
	TestDate   NullDate   `tbl:"tbl_subject_lab_skin" json:"test_date"  validate:"omitempty"`
	ADRCVisit  NullInt64  `tbl:"tbl_subject_lab_skin" json:"adrc_visit"`
	Notes      NullString `tbl:"tbl_subject_lab_skin" json:"notes"`
}

type SubjectLabAccessor[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv | SubjectLabSkin] interface {
	GetSubjectLabPtr(*T) (*SubjectLab, error)
	ReadBySubjectID(id int64) ([]T, error)
	ReadAll() ([]T, error)
	ReadRange(int64, int64) ([]T, int64, error)
	Create(subjectLab T) (T, error)
	DeleteAll() error
	Update(id int64, subjectLab *T, fields []string) (T, error)
	DeleteByID(id int64) error
}

func GetSubjectLabRenderer[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv | SubjectLabSkin](subjectLabs []T) render.Renderer {
	return &getRenderer[T]{
		Data:           subjectLabs,
		HTTPStatusCode: 200,
	}
}

func GetSubjectLabRangeRenderer[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv | SubjectLabSkin](subjectLabs []T, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[T]{
		Data:           subjectLabs,
		Offset:         offset,
		Total:          total,
		HTTPStatusCode: 200,
	}
}

func PostSubjectLabRenderer[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv | SubjectLabSkin](subjectLab T) render.Renderer {
	return &patchRenderer[T]{
		Data:           subjectLab,
		HTTPStatusCode: 201,
	}
}

func PatchSubjectLabRenderer[T SubjectLabMri | SubjectLabLp | SubjectLabPet | SubjectLabPwv | SubjectLabSkin](subjectLab T) render.Renderer {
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
