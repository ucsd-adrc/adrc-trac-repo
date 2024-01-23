package domain

import (
	"database/sql"
	"time"

	"github.com/go-chi/render"
)

type SubjectReferred struct {
	ID                     int            `json:"id" validate:"isdefault"`
	CreateDate             time.Time      `json:"create_date" validate:"omitempty"`
	CreateBy               string         `json:"create_by" validate:"omitempty"`
	SubjectID              int64          `json:"subject_id" validate:"required"`
	ProtocolID             sql.NullInt64  `json:"protocol_id"`
	ProtocolTitle          string         `json:"protocol_title"`
	ProtocolKey            sql.NullString `json:"protocol_key"`
	StatusID               sql.NullInt64  `json:"subject_referred_status_id"`
	StatusDate             NullDate       `json:"subject_referred_status_date" validate:"omitempty"`
	StatusReason           sql.NullString `json:"subject_referred_status_reason"`
	StatusComment          sql.NullString `json:"subject_referred_status_comment"`
	FirstName              string         `json:"first_name" validate:"required"`
	LastName               string         `json:"last_name" validate:"required"`
	RegtryId               sql.NullInt64  `json:"regtry_id" validate:"omitempty"`
	InitialContactDate     NullDate       `json:"initial_contact_date" validate:"omitempty"`
	ReferralSourceID       sql.NullInt64  `json:"referral_source_id"`
	ReferringPhysicianName sql.NullString `json:"referring_physician_name"`
	HispanicStatus         sql.NullString `json:"demographic_hispanic"`
	PrimaryLanguage        sql.NullString `json:"demographic_language_1"`
	LastDiagnosis          sql.NullString `json:"last_dx"`
	ContactDiagnosis       sql.NullString `json:"contact_dx"`
}

type SubjectReferredAccessor interface {
	ReadByProtocolID(protocol_id int) ([]SubjectReferred, error)
	ReadBySubjectID(subject_id int) ([]SubjectReferred, error)
	ReadAll() ([]SubjectReferred, error)
	ReadRange(int, int) ([]SubjectReferred, int, error)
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
