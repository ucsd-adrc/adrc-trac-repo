package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Staff struct {
	ID           int64     `json:"id" validate:"isdefault"`
	CreateDate   time.Time `json:"create_date" validate:"omitempty"`
	CreateBy     string    `json:"create_by" validate:"required"`
	FirstName    string    `json:"first_name" validate:"required"`
	MiddleName   string    `json:"middle_name"`
	LastName     string    `json:"last_name" validate:"required"`
	Credentials  string    `json:"credentials"`
	Organization string    `json:"organization"`
	Department   string    `json:"department"`
	TelPrimary   string    `json:"tel_primary"`
	FaxPrimary   string    `json:"fax_primary"`
}

type StaffAccessor interface {
	ReadByID(id int64) ([]Staff, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
}

func GetStaffRenderer(staff []Staff) render.Renderer {
	return &getRenderer[Staff]{
		Data:           staff,
		HTTPStatusCode: 200,
	}
}

func PostStaffRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteStaffRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
