package domain

import (
	"database/sql"
	"time"

	"github.com/go-chi/render"
)

type Staff struct {
	ID                 int64          `json:"id" validate:"isdefault"`
	CreateDate         time.Time      `json:"create_date" validate:"omitempty"`
	CreateBy           sql.NullString `json:"create_by" validate:"omitempty"`
	FirstName          sql.NullString `json:"first_name" validate:"required"`
	MiddleName         sql.NullString `json:"middle_name"`
	LastName           sql.NullString `json:"last_name" validate:"required"`
	Credentials        sql.NullString `json:"credentials"`
	StaffTypeID        sql.NullInt64  `json:"staff_type_id" validate:"omitempty"`
	Organization       sql.NullString `json:"organization"`
	Department         sql.NullString `json:"department"`
	MedicalGroup       sql.NullString `json:"medical_group"`
	OutreachSpeciality sql.NullString `json:"outreach_speciality"`
	StaffLocationID    sql.NullInt64  `json:"staff_location_id" validate:"omitempty"`
	UCSDMailCode       sql.NullString `json:"ucsd_mail_code"`
	InactiveDate       NullDate       `json:"inactive_date"`
	IsActive           bool           `json:"is_active"`
	HasPhysician       bool           `json:"has_physician"`
	IsFromUCSD         bool           `json:"is_from_ucsd"`
	IsFromADRC         bool           `json:"is_from_adrc"`
	IsPromatora        bool           `json:"is_promatora"`
	TelPrimary         sql.NullString `json:"tel_primary"`
	TelPrimaryExt      sql.NullString `json:"tel_primary_ext"`
	// TelPrimaryNote
	FaxPrimary        sql.NullString `json:"fax_primary"`
	FaxPrimaryNote    sql.NullString `json:"fax_primary_note"`
	EmailPrimary      sql.NullString `json:"email_primary"`
	EmailAlternate    sql.NullString `json:"email_alternate"`
	StaffURL          sql.NullString `json:"staff_url"`
	Address1Street1   sql.NullString `json:"address1_street1"`
	Address1Street2   sql.NullString `json:"address1_street2"`
	Address1City      sql.NullString `json:"address1_city"`
	Address1State     sql.NullString `json:"address1_state"`
	Address1Zip       sql.NullString `json:"address1_zip"`
	OutreachVisitDate NullDate       `json:"outreach_visit_date"`
	VisitNotes        sql.NullString `json:"visit_notes"`
}

type StaffLookup struct {
	ID          int64          `json:"id" validate:"isdefault"`
	LastName    sql.NullString `json:"last_name" validate:"required"`
	MiddleName  sql.NullString `json:"middle_name"`
	FirstName   sql.NullString `json:"first_name" validate:"required"`
	Credentials sql.NullString `json:"credentials"`
}

type StaffAccessor interface {
	ReadByID(id int64) (Staff, error)
	ReadAll() ([]StaffLookup, error)
	ReadRange(int64, int64) ([]StaffLookup, int64, error)
	Update(id int64, staff Staff, fields []string) (Staff, error)
	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
}

func GetStaffRenderer(staffs []Staff) render.Renderer {
	return &getRenderer[Staff]{
		Data:           staffs,
		HTTPStatusCode: 200,
	}
}

func GetStaffRangeRenderer(staff []StaffLookup, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[StaffLookup]{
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

func PatchStaffRenderer(staff Staff) render.Renderer {
	return &patchRenderer[Staff]{
		HTTPStatusCode: 200,
		Data:           staff,
	}
}

func DeleteStaffRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
