package domain

import (
	"github.com/go-chi/render"
)

type Staff struct {
	ID                 int64      `json:"id"`
	CreateDate         NullDate   `json:"create_date" validate:"omitempty"`
	CreateBy           NullString `json:"create_by" validate:"omitempty"`
	FirstName          NullString `json:"first_name" validate:"required"`
	MiddleName         NullString `json:"middle_name"`
	LastName           NullString `json:"last_name" validate:"required"`
	Credentials        NullString `json:"credentials"`
	StaffTypeCombo     NullString `json:"staff_type_combo" validate:"omitempty"`
	Organization       NullString `json:"organization"`
	Department         NullString `json:"department"`
	MedicalGroup       NullString `json:"medical_group"`
	OutreachSpeciality NullString `json:"outreach_speciality"`
	StaffLocationID    NullInt64  `json:"staff_location_id" validate:"omitempty"`
	UCSDMailCode       NullString `json:"ucsd_mail_code"`
	InactiveDate       NullDate   `json:"inactive_date"`
	IsActive           bool       `json:"is_active"`
	HasClinician       bool       `json:"has_clinician"`
	IsFromUCSD         bool       `json:"is_from_ucsd"`
	IsFromADRC         bool       `json:"is_from_adrc"`
	IsPromatora        bool       `json:"is_promatora"`
	TelPrimary         NullString `json:"tel_primary"`
	TelPrimaryExt      NullString `json:"tel_primary_ext"`
	TelPrimaryNote     NullString `json:"tel_primary_note"`
	FaxPrimary         NullString `json:"fax_primary"`
	FaxPrimaryNote     NullString `json:"fax_primary_note"`
	MedRecordTel       NullString `json:"med_record_tel"`
	MedRecordFax       NullString `json:"med_record_fax"`
	EmailPrimary       NullString `json:"email_primary"`
	EmailAlternate     NullString `json:"email_alternate"`
	StaffURL           NullString `json:"staff_url"`
	Address1Street1    NullString `json:"address1_street1"`
	Address1Street2    NullString `json:"address1_street2"`
	Address1City       NullString `json:"address1_city"`
	Address1State      NullString `json:"address1_state"`
	Address1Zip        NullString `json:"address1_zip"`
	OutreachVisitDate  NullDate   `json:"outreach_visit_date"`
	VisitNotes         NullString `json:"visit_notes"`
	Status             NullString `json:"status" validate:"omitempty"`
	StatusDate         NullDate   `json:"status_date" validate:"omitempty"`
}

type StaffLookup struct {
	ID           int64      `json:"id" validate:"isdefault"`
	LastName     NullString `json:"last_name" validate:"required"`
	MiddleName   NullString `json:"middle_name"`
	FirstName    NullString `json:"first_name" validate:"required"`
	Credentials  NullString `json:"credentials"`
	IsActive     bool       `json:"is_active"`
	EmailPrimary NullString `json:"email_primary"`
}

type StaffAccessor interface {
	ReadByID(id int64) (Staff, error)
	ReadAll() ([]StaffLookup, error)
	ReadRange(int64, int64) ([]StaffLookup, int64, error)
	Update(id int64, staff Staff, fields []string) (Staff, error)
	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
	Create(staff Staff) (int64, error)
	DeleteByID(id int64) error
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
