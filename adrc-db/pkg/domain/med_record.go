package domain

import (
	"time"

	"github.com/go-chi/render"
)

type MedRecord struct {
	ID           int64     `tbl:"tbl_recruitment_med_record" json:"id" validate:"isdefault"`
	CreateDate   time.Time `tbl:"tbl_recruitment_med_record" json:"create_date" validate:"omitempty"`
	CreateBy     string    `tbl:"tbl_recruitment_med_record" json:"create_by" validate:"omitempty"`
	SubjectID    int64     `tbl:"tbl_recruitment_med_record" json:"subject_id" validate:"required"`
	StaffID      int64     `tbl:"tbl_recruitment_med_record" json:"staff_id" validate:"required"`
	FirstName    string    `tbl:"tbl_staff" json:"first_name" validate:"omitempty"`
	MiddleName   string    `tbl:"tbl_staff" json:"middle_name" validate:"omitempty"`
	LastName     string    `tbl:"tbl_staff" json:"last_name" validate:"omitempty"`
	Credentials  string    `tbl:"tbl_staff" json:"credentials" validate:"omitempty"`
	Organization string    `tbl:"tbl_staff" json:"organization" validate:"omitempty"`
	Department   string    `tbl:"tbl_staff" json:"department" validate:"omitempty"`
	TelPrimary   string    `tbl:"tbl_staff" json:"tel_primary" validate:"omitempty"`
	FaxPrimary   string    `tbl:"tbl_staff" json:"fax_primary" validate:"omitempty"`
	RequestDate  NullDate  `tbl:"tbl_recruitment_med_record" json:"request_date" validate:"omitempty"`
	ResponseDate NullDate  `tbl:"tbl_recruitment_med_record" json:"response_date" validate:"omitempty"`
	RequestNote  string    `tbl:"tbl_recruitment_med_record" json:"request_note"`
}

type MedRecordAccessor interface {
	ReadBySubjectID(subjId int64) ([]MedRecord, error)
	Update(id int64, medRecord MedRecord, fields []string) (MedRecord, error)
	Create(medRecord MedRecord) (MedRecord, error)
	DeleteByID(id int64) error
}

func GetRecordsRenderer(records []MedRecord) render.Renderer {
	return &getRenderer[MedRecord]{
		Data:           records,
		HTTPStatusCode: 200,
	}
}

func PostRecordRenderer(medRecord MedRecord) render.Renderer {
	return &patchRenderer[MedRecord]{
		Data:           medRecord,
		HTTPStatusCode: 201,
	}
}

func DeleteRecordRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}

func PatchRecordRenderer(medRecord MedRecord) render.Renderer {
	return &patchRenderer[MedRecord]{
		Data:           medRecord,
		HTTPStatusCode: 200,
	}
}
