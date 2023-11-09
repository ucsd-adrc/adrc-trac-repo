package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Staff struct {
<<<<<<< HEAD
	ID                int64     `json:"id" validate:"isdefault"`
	CreateDate        time.Time `json:"create_date" validate:"omitempty"`
	CreateBy          string    `json:"create_by" validate:"required"`
	IsActive          bool      `json:"is_active"`
	InactiveDate      time.Time `json:"inactive_date"`
	HasPhysician      bool      `json:"has_physician"`
	IsFromUCSD        bool      `json:"is_from_ucsd"`
	IsPromatora       bool      `json:"is_promatora"`
	StaffTypeID       int64     `json:"staff_type_id"`
	StaffLocationID   int64     `json:"staff_location_id"`
	StaffURL          bool      `json:"staff_url"`
	FirstName         string    `json:"first_name" validate:"required"`
	MiddleName        string    `json:"middle_name"`
	LastName          string    `json:"last_name" validate:"required"`
	Credentials       string    `json:"credentials"`
	Organization      string    `json:"organization"`
	Department        string    `json:"department"`
	MedicalGroup      string    `json:"medical_group"`
	OutreachSpecialty string    `json:"outreach_specialty"`
	UCSDMailCode      string    `json:"ucsd_mail_code"`
	EmailAlternate    string    `json:"email_alternate"`
	TelPrimary        string    `json:"tel_primary"`
	TelPrimaryExt     string    `json:"tel_primary_ext"`
	FaxPrimary        string    `json:"fax_primary"`
	FaxPrimaryNote    string    `json:"fax_primary_note"`
	Address1Street1   string    `json:"address1_street1"`
	Address1Street2   string    `json:"address1_street2"`
	Address1City      string    `json:"address1_city"`
	Address1State     string    `json:"address1_state"`
	Address1Zip       string    `json:"address1_zip"`
	OutreachVisitDate time.Time `json:"outreach_visit_date"`
	VisitNotes        string    `json:"visit_notes"`
=======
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
>>>>>>> 58/feat/PI_dropdowns
}

type StaffAccessor interface {
	ReadByID(id int64) ([]Staff, error)
	ReadAll()([]Staff, error)
	ReadRange(int64, int64) ([]Staff, int64, error)
	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
}

func GetStaffRenderer(staff []Staff) render.Renderer {
	return &getRenderer[Staff]{
		Data:           staff,
		HTTPStatusCode: 200,
	}
}


func GetStaffRangeRenderer(staff []Staff, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[Staff]{
		Data:           staff,
		Offset:         offset,
		Total:          total,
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
