package domain

import (
	"time"

	"github.com/go-chi/render"
)

type ReferredSubject struct {
	ID            int       `json:"id" validate:"isdefault"`
	CreateDate    time.Time `json:"create_date" validate:"omitempty"`
	CreateBy      string    `json:"create_by" validate:"required"`
	SubjectID     int64     `json:"subject_id" validate:"requied"`
	ProtocolID    int       `json:"protocol_id" validate:"requied"`
	ProtocolKey   string    `json:"protocol_key"`
	StatusID      int       `json:"subject_referred_status_id"`
	StatusDate    NullDate  `json:"subject_referred_status_date"`
	StatusReason  string    `json:"subject_referred_status_reason"`
	StatusComment string    `json:"subject_referred_status_comment"`
}

type ReferredSubjectAccessor interface {
	ReadByID(id int) (ReferredSubject, error)
	ReadAll() ([]ReferredSubject, error)
	ReadRange(int, int) ([]ReferredSubject, int, error)
}

func GetReferredSubjectsRenderer(records []ReferredSubject) render.Renderer {
	return &getRenderer[ReferredSubject]{
		Data:           records,
		HTTPStatusCode: 200,
	}
}
