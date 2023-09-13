package domain

import (
	"time"

	"github.com/go-chi/render"
)

type MedRecord struct {
	ID              int64     `json:"id" validate:"isdefault"`
	CreateDate      time.Time `json:"create_date" validate:"omitempty"`
	CreateBy        string    `json:"create_by" validate:"required"`
	StaffID         int64     `json:"staff_id" validate:"required"`
	SubjID          int64     `json:"subject_id" validate:"required"`
	RequestHasSent  bool      `json:"request_sent" validate:"omitempty"`
	RequestSentDate NullDate  `json:"request_date" validate:"omitempty"`
	RequestNote     string    `json:"request_note"`
}

type MedRecordAccessor interface {
	Create(MedRecord) (int64, error)
	ReadBySubjectID(subjId int64) ([]MedRecord, error)
	Delete(id int64) error
}

func GetRecordsRenderer(records []MedRecord) render.Renderer {
	return &getRenderer[MedRecord]{
		Data:           records,
		HTTPStatusCode: 200,
	}
}

func PostRecordRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteRecordRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
