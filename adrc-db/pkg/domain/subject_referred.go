package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectReferred struct {
	ID                     int64      `tbl:"tbl_subject_referred" json:"id" validate:"isdefault"`
	CreateDate             time.Time  `tbl:"tbl_subject_referred" json:"create_date" validate:"omitempty"`
	CreateBy               string     `tbl:"tbl_subject_referred" json:"create_by" validate:"omitempty"`
	SubjectID              int64      `tbl:"tbl_subject_referred" json:"subject_id" validate:"required"`
	ProtocolID             NullInt64  `tbl:"tbl_subject_referred" json:"protocol_id" validate:"omitempty"`
	ProtocolTitle          string     `tbl:"tbl_protocol" json:"title" validate:"omitempty"`
	ProtocolKey            NullString `tbl:"tbl_subject_referred" json:"protocol_key"`
	StatusCombo            NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo" validate:"omitempty"`
	StatusDate             NullDate   `tbl:"tbl_subject_referred" json:"subject_referred_status_date" validate:"omitempty"`
	StatusReason           NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_reason"`
	StatusComment          NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_comment"`
	FirstName              string     `tbl:"tbl_subject" json:"first_name" validate:"required"`
	LastName               string     `tbl:"tbl_subject" json:"last_name" validate:"required"`
	AdrcLongId             NullInt64  `tbl:"tbl_subject" json:"adrc_long_id" validate:"omitempty"`
	InitialContactDate     NullDate   `tbl:"tbl_recruitment" json:"initial_contact_date" validate:"omitempty"`
	ReferralSourceCombo    NullString `tbl:"tbl_subject_referred" json:"referral_source_combo" validate:"omitempty"`
	ReferringClinicianName NullString `tbl:"tbl_recruitment" json:"referring_clinician_name"`
	HispanicStatus         NullString `tbl:"tbl_subject" json:"hispanic"`
	PrimaryLanguage        NullString `tbl:"tbl_subject" json:"demographic_language_1"`
	LastDiagnosis          NullString `tbl:"tbl_subject" json:"last_dx"`
	ContactDiagnosis       NullString `tbl:"tbl_subject_screen" json:"contact_dx"`
	ConsentDate            NullDate   `tbl:"tbl_subject_referred" json:"consent_date"`
	DataAgeMonth           NullInt64  `tbl:"tbl_subject_referred" json:"data_age_month" validate:"omitempty"`
}

type SubjectReferredAccessor interface {
	ReadByProtocolID(protocol_id int) ([]SubjectReferred, error)
	ReadBySubjectID(subject_id int) ([]SubjectReferred, error)
	Update(id int64, subjectReferred SubjectReferred, fields []string) (SubjectReferred, error)
	Create(subjectReferred SubjectReferred) (SubjectReferred, error)
	DeleteByID(id int64) error
}

func GetSubjectReferredRenderer(subjects []SubjectReferred) render.Renderer {
	return &getRenderer[SubjectReferred]{
		Data:           subjects,
		HTTPStatusCode: 200,
	}
}

func GetSubjectReferredRangeRenderer(subjects []SubjectReferred, total int, offset int) render.Renderer {
	return &getRangeRenderer[SubjectReferred]{
		Data:           subjects,
		Offset:         int64(offset),
		Total:          int64(total),
		HTTPStatusCode: 200,
	}
}

func PostSubjectReferredRenderer(subjectReferred SubjectReferred) render.Renderer {
	return &patchRenderer[SubjectReferred]{
		Data:           subjectReferred,
		HTTPStatusCode: 201,
	}
}

func DeleteSubjectReferredRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}

func PatchSubjectReferredRenderer(subjectReferred SubjectReferred) render.Renderer {
	return &patchRenderer[SubjectReferred]{
		Data:           subjectReferred,
		HTTPStatusCode: 200,
	}
}
