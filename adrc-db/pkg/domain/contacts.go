package domain

import (
	"database/sql"
	"time"

	"github.com/go-chi/render"
)

type Contacts struct {
	ID                        int64          `json:"id" validate:"isdefault"`
	CreateDate                time.Time      `json:"create_date" validate:"omitempty"`
	CreateBy                  sql.NullString `json:"create_by" validate:"omitempty"`
	SubjectID                 int64          `json:"subject_id" validate:"required"`
	Contact_type              sql.NullString `json:"contact_type"`
	Relationship_with_subject sql.NullString `json:"relationship_with_subject"`
	// relationship_duration
	// live_alone
	Live_with_subject      bool           `json:"live_with_subject"`
	Mailing_address        sql.NullString `json:"mailing_address"`
	Contact_for_scheduling sql.NullString `json:"contact_for_scheduling"`
	Autopsy_contact        bool           `json:"autopsy_contact"`
	First_name             sql.NullString `json:"first_name" validate:"required"`
	Middle_name            sql.NullString `json:"middle_name"`
	Last_name              sql.NullString `json:"last_name" validate:"required"`
	// facility_type
	Salutation              sql.NullString `json:"salutation"`
	Salutation_2            sql.NullString `json:"salutation_2"`
	Include_in_email_blasts bool           `json:"include_in_email_blasts"`
	// organization_company
	Address_street1 sql.NullString `json:"address_street1"`
	Address_street2 sql.NullString `json:"address_street2"`
	Address_city    sql.NullString `json:"address_city"`
	Address_state   sql.NullString `json:"address_state"`
	Address_zip     sql.NullString `json:"address_zip"`
	Comment         sql.NullString `json:"comment"`
	Email_primary   sql.NullString `json:"email_primary" validate:"required"`
	Email_secondary sql.NullString `json:"email_secondary"`
	Tel_home        sql.NullString `json:"tel_home"`
	Tel_work        sql.NullString `json:"tel_work"`
	Tel_mobile      sql.NullString `json:"tel_mobile"`
	Tel_other       sql.NullString `json:"tel_other"`
	Preferred_phone sql.NullString `json:"preferred_phone" validate:"required"`
}

type ContactsAccessor interface {
	ReadBySubjectID(id int64) ([]Contacts, error)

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
