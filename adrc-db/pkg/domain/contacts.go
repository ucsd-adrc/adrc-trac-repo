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
	Live_with_subject              Bool       `json:"live_with_subject"`
	IsMailingAddressCombo          NullString `json:"is_mailing_address_combo"`
	AgreeContactForSchedulingCombo NullString `json:"agree_contact_for_scheduling_combo"`
	Autopsy_contact                Bool       `json:"autopsy_contact"`
	First_name                     NullString `json:"first_name" validate:"required"`
	Middle_name                    NullString `json:"middle_name"`
	Last_name                      NullString `json:"last_name" validate:"required"`
	Salutation                     NullString `json:"salutation"`
	Include_in_email_blasts        NullBool   `json:"include_in_email_blasts"`
	Address_street1                NullString `json:"address_street1"`
	Address_street2                NullString `json:"address_street2"`
	Address_city                   NullString `json:"address_city"`
	Address_state                  NullString `json:"address_state"`
	Address_zip                    NullString `json:"address_zip"`
	HasDiffMailingAddress          NullBool   `json:"has_different_mailing_address"`
	Mailing_address_street1        NullString `json:"mailing_address_street1"`
	Mailing_address_street2        NullString `json:"mailing_address_street2"`
	Mailing_address_city           NullString `json:"mailing_address_city"`
	Mailing_address_state          NullString `json:"mailing_address_state"`
	Mailing_address_zip            NullString `json:"mailing_address_zip"`
	Comment                        NullString `json:"comment"`
	Email_primary                  NullString `json:"email_primary" validate:"required"`
	Email_secondary                NullString `json:"email_secondary"`
	Phone_primary                  NullString `json:"phone_primary"`
	Phone_primary_mobile           NullBool   `json:"phone_primary_mobile"`
	Phone_alt                      NullString `json:"phone_alt"`
	Phone_alt_mobile               NullBool   `json:"phone_alt_mobile"`
	Valid                          Bool       `json:"valid" validate:"omitempty"`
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
