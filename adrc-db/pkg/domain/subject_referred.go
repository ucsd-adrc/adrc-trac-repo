package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectReferred struct {
	ID            int       `json:"id" validate:"isdefault"`
	CreateDate    time.Time `json:"create_date" validate:"omitempty"`
	CreateBy      string    `json:"create_by" validate:"required"`
	SubjectID     int64     `json:"subject_id" validate:"required"`
	ProtocolID    int       `json:"protocol_id"`
	ProtocolKey   string    `json:"protocol_key"`
	StatusID      int       `json:"subject_referred_status_id"`
	StatusDate    NullDate  `json:"subject_referred_status_date" validate:"omitempty"`
	StatusReason  string    `json:"subject_referred_status_reason"`
	StatusComment string    `json:"subject_referred_status_comment"`
}

type SubjectReferredAccessor interface {
	ReadBySubjectID(id int) (SubjectReferred, error)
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
