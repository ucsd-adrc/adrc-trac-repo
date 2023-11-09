package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Contacts struct {
	ID           				int64     `json:"id" validate:"isdefault"`
	CreateDate   				time.Time `json:"create_date" validate:"omitempty"`
	CreateBy     				string    `json:"create_by" validate:"required"`
	contact_type        		string
    relationship_with_subject   string
    live_with_subject           boolean
    mailing_address             integer
    contact_for_scheduling      integer
    autopsy_contact             boolean default false
    first_name                  string
    middle_name                 string
    last_name                   string
    salutation                  string
    salutation_2                string
    include_in_email_blasts     string default 'No'
    address_street1             string
    address_street2             string
    address_city                string
    address_state               string
    address_zip                 string
    email_primary               string
    email_secondary             string
    tel_home                    string
    tel_work                    string
    tel_mobile                  string
    tel_other                   string
    preferred_phone             string
    comment                     string

}

type ContactAccessor interface {
	ReadByID(id int64) ([]Contacts, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
}

func GetContactsRenderer(contact []Contacts) render.Renderer {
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
