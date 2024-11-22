package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Subject struct {
	ID             int64      `json:"id" validate:"omitempty"`
	CreateDate     time.Time  `json:"create_date" validate:"omitempty"`
	CreateBy       string     `json:"create_by" validate:"omitempty"`
	FirstName      string     `json:"first_name" validate:"required"`
	MiddleName     string     `json:"middle_name"`
	LastName       string     `json:"last_name" validate:"required"`
	RegistryStatus NullString `tbl:"tbl_subject" json:"registry_status" validate:"omitempty"`
	LongStatus     NullString `tbl:"tbl_subject" json:"long_status" validate:"omitempty"`
	RegistryDate   NullDate   `tbl:"tbl_subject" json:"registry_date" validate:"omitempty"`
	LongDate       NullDate   `tbl:"tbl_subject" json:"long_date" validate:"omitempty"`
	RegistryId     NullInt64  `tbl:"tbl_subject" json:"registry_id" validate:"omitempty"`
	LongId         NullInt64  `tbl:"tbl_subject" json:"long_id" validate:"omitempty"`
	ADRCLongId     int64      `json:"adrc_long_id" validate:"omitempty"`
	Initials       NullString `json:"initials" validate:"isdefault"`
	InformantName  NullString `tbl:"tbl_contacts" json:"informant_name" validate:"omitempty"`
}

type SubjectAccessor interface {
	ReadByID(id int64) (Subject, error)
	ReadAll() ([]Subject, error)
	ReadRange(int64, int64) ([]Subject, int64, error)
	Create(subject Subject) (int64, error)
	Update(id int64, subject Subject, fields []string) (Subject, error)
	DeleteByID(id int64) error
	DeleteAll() error
}

func GetSubjectRenderer(subjects []Subject) render.Renderer {
	return &getRenderer[Subject]{
		Data:           subjects,
		HTTPStatusCode: 200,
	}
}

func GetSubjectRangeRenderer(subjects []Subject, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[Subject]{
		Data:           subjects,
		Offset:         offset,
		Total:          total,
		HTTPStatusCode: 200,
	}
}

func PostSubjectRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func PatchSubjectRenderer(subject Subject) render.Renderer {
	return &patchRenderer[Subject]{
		HTTPStatusCode: 200,
		Data:           subject,
	}
}

func DeleteSubjectRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
