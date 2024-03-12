package domain

import (
	"time"

	"github.com/go-chi/render"
)

type MedRecord struct {
	ID             int64     `json:"id" validate:"isdefault"`
	CreateDate     time.Time `json:"create_date" validate:"omitempty"`
	CreateBy       string    `json:"create_by" validate:"omitempty"`
	SubjectID      int64     `json:"subject_id" validate:"required"`
	FirstName      string    `json:"first_name" validate:"required"`
	MiddleName     string    `json:"middle_name"`
	LastName       string    `json:"last_name" validate:"required"`
	Credentials    string    `json:"credentials" validate:"omitempty"`
	Organization   string    `json:"organization"`
	Department     string    `json:"department"`
	TelPrimary     string    `json:"tel_primary"`
	FaxPrimary     string    `json:"fax_primary"`
<<<<<<< HEAD
	RequestHasSent Bool      `json:"request_sent"`
=======
>>>>>>> 5367061deaf2c310f88ef32177ca0b0d218bed06
	RequestDate    NullDate  `json:"request_date" validate:"omitempty"`
	ResponseDate   NullDate  `json:"response_date" validate:"omitempty"`
	RequestNote    string    `json:"request_note"`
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
