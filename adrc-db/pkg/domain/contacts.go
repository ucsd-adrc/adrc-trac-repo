package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Contacts struct {
	ID                             int64      `json:"id" validate:"isdefault"`
	CreateDate                     time.Time  `json:"create_date" validate:"omitempty"`
	CreateBy                       NullString `json:"create_by" validate:"omitempty"`
	SubjectID                      int64      `json:"subject_id" validate:"required"`
	Contact_type                   NullString `json:"contact_type"`
	Relationship_with_subject      NullString `json:"relationship_with_subject"`
	Relationship_duration          NullString `json:"relationship_duration"`
	Live_alone                     bool       `json:"live_alone"`
	Live_with_subject              bool       `json:"live_with_subject"`
	IsMailingAddressCombo          NullString `json:"is_mailing_address_combo"`
	AgreeContactForSchedulingCombo NullString `json:"agree_contact_for_scheduling_combo"`
	Autopsy_contact                bool       `json:"autopsy_contact"`
	First_name                     NullString `json:"first_name" validate:"required"`
	Middle_name                    NullString `json:"middle_name"`
	Last_name                      NullString `json:"last_name" validate:"required"`
	Facility_type                  NullString `json:"facility_type"`
	Salutation                     NullString `json:"salutation"`
	Salutation_2                   NullString `json:"salutation_2"`
	Include_in_email_blasts        bool       `json:"include_in_email_blasts"`
	Organization_company           NullString `json:"organization_company"`
	Address_street1                NullString `json:"address_street1"`
	Address_street2                NullString `json:"address_street2"`
	Address_city                   NullString `json:"address_city"`
	Address_state                  NullString `json:"address_state"`
	Address_zip                    NullString `json:"address_zip"`
	Comment                        NullString `json:"comment"`
	Email_primary                  NullString `json:"email_primary" validate:"required"`
	Email_secondary                NullString `json:"email_secondary"`
	Tel_home                       NullString `json:"tel_home"`
	Tel_work                       NullString `json:"tel_work"`
	Tel_mobile                     NullString `json:"tel_mobile"`
	Tel_other                      NullString `json:"tel_other"`
	Preferred_phone                NullString `json:"preferred_phone" validate:"required"`
}

type ContactsAccessor interface {
	ReadBySubjectID(id int64) ([]Contacts, error)
	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
	Update(id int64, contacts Contacts, fields []string) (Contacts, error)
	Create(contacts Contacts) (int64, error)
	DeleteByID(id int64) error
}

func GetContactsRenderer(contacts []Contacts) render.Renderer {
	return &getRenderer[Contacts]{
		Data:           contacts,
		HTTPStatusCode: 200,
	}
}

func PostContactsRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteContactsRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}

func PatchContactsRenderer(contacts Contacts) render.Renderer {
	return &patchRenderer[Contacts]{
		Data:           contacts,
		HTTPStatusCode: 200,
	}
}
