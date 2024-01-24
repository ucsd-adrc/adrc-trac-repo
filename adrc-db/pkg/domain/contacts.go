package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Contacts struct {
	ID                        int64     `json:"id" validate:"isdefault"`
	CreateDate                time.Time `json:"create_date" validate:"omitempty"`
	CreateBy                  string    `json:"create_by" validate:"omitempty"`
	SubjectID                 int64     `json:"subject_id" validate:"required"`
	Contact_type              string    `json:"contact_type"`
	Relationship_with_subject string    `json:"relationship_with_subject"`
	Live_with_subject         bool      `json:"live_with_subject"`
	Mailing_address           string    `json:"mailing_address"`
	Contact_for_scheduling    string    `json:"contact_for_scheduling"`
	Autopsy_contact           bool      `json:"autopsy_contact"`
	First_name                string    `json:"first_name" validate:"required"`
	Middle_name               string    `json:"middle_name"`
	Last_name                 string    `json:"last_name" validate:"required"`
	Salutation                string    `json:"salutation"`
	Salutation_2              string    `json:"salutation_2"`
	Include_in_email_blasts   bool      `json:"include_in_email_blasts"`
	Address_street1           string    `json:"address_street1"`
	Address_street2           string    `json:"address_street2"`
	Address_city              string    `json:"address_city"`
	Address_state             string    `json:"address_state"`
	Address_zip               string    `json:"address_zip"`
	Email_primary             string    `json:"email_primary" validate:"required"`
	Email_secondary           string    `json:"email_secondary"`
	Tel_home                  string    `json:"tel_home"`
	Tel_work                  string    `json:"tel_work"`
	Tel_mobile                string    `json:"tel_mobile"`
	Tel_other                 string    `json:"tel_other"`
	Preferred_phone           string    `json:"preferred_phone" validate:"required"`
	Comment                   string    `json:"comment"`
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
