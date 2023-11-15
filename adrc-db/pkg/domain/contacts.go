package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Contacts struct {
	ID           				int64       `json:"id" validate:"isdefault"`
	CreateDate   				time.Time   `json:"create_date" validate:"omitempty"`
	CreateBy     				string      `json:"create_by" validate:"required"`
	contact_type        		string      `json:"contact_type"`
    relationship_with_subject   string      `json:"relationship_with_subject"`
    live_with_subject           bool        `json:"live_with_subject"`
    mailing_address             string      `json:"mailing_address"`
    contact_for_scheduling      string      `json:"contact_for_scheduling"`
    autopsy_contact             bool        `json:"autopsy_contact"`
    first_name                  string      `json:"first_name" validate:"required"`
    middle_name                 string      `json:"middle_name"`
    last_name                   string      `json:"last_name" validate:"required"`
    salutation                  string      `json:"salutation"`
    salutation_2                string      `json:"salutation_2"`
    include_in_email_blasts     bool        `json:"include_in_email_blasts"`
    address_street1             string      `json:"address_street1"`
    address_street2             string      `json:"address_street2"`
    address_city                string      `json:"address_city"`
    address_state               string      `json:"address_state"`
    address_zip                 string      `json:"adress_zip"`
    email_primary               string      `json:"email_primary" validate:"required"`
    email_secondary             string      `json:"email_secondary"`
    tel_home                    string      `json:"tel_home"`
    tel_work                    string      `json:"tel_work"`
    tel_mobile                  string      `json:"tel_mobile"`
    tel_other                   string      `json:"tel_other"`
    preferred_phone             string      `json:"preferred_phone" validate:"required"`
    comment                     string      `json:"comment"`
}

type ContactsAccessor interface {
	ReadByID(id int64) ([]Contacts, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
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
