package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectReferred struct {
	ID                     int       `json:"id" validate:"isdefault"`
	CreateDate             time.Time `json:"create_date" validate:"omitempty"`
	CreateBy               string    `json:"create_by" validate:"required"`
	SubjectID              int64     `json:"subject_id" validate:"required"`
	ProtocolID             int       `json:"protocol_id"`
	ProtocolTitle          string    `json:"protocol_title"`
	ProtocolKey            string    `json:"protocol_key"`
	StatusID               int       `json:"subject_referred_status_id"`
	StatusDate             NullDate  `json:"subject_referred_status_date" validate:"omitempty"`
	StatusReason           string    `json:"subject_referred_status_reason"`
	StatusComment          string    `json:"subject_referred_status_comment"`
	FirstName              string    `json:"first_name" validate:"required"`
	LastName               string    `json:"last_name" validate:"required"`
	RegtryId               int64     `json:"regtry_id" validate:"omitempty"`
	InitialContactDate     NullDate  `json:"initial_contact_date" validate:"omitempty"`
	ReferralSourceID       int       `json:"recruitment_referral_source_id"`
	ReferringPhysicianName string    `json:"recruitment_referring_physician_name"`
	HispanicStatus         string    `json:"demographic_hispanic"`
	PrimaryLanguage        string    `json:"demographic_primary_language"`
	LastDiagnosis          string    `json:"last_dx"`
	ContactDiagnosis       string    `json:"contact_dx"`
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
