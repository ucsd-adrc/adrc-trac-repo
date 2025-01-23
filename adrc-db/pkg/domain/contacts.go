package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Contacts struct {
	ID                             int64      `tbl:"tbl_subject_contacts" json:"id" validate:"isdefault"`
	CreateDate                     time.Time  `tbl:"tbl_subject_contacts" json:"create_date" validate:"omitempty"`
	CreateBy                       NullString `tbl:"tbl_subject_contacts" json:"create_by" validate:"omitempty"`
	SubjectID                      int64      `tbl:"tbl_subject_contacts" json:"subject_id" validate:"required"`
	Contact_type                   NullString `tbl:"tbl_subject_contacts" json:"contact_type"`
	Relationship_with_subject      NullString `tbl:"tbl_subject_contacts" json:"relationship_with_subject"`
	Live_with_subject              Bool       `tbl:"tbl_subject_contacts" json:"live_with_subject"`
	IsMailingAddressCombo          NullString `tbl:"tbl_subject_contacts" json:"is_mailing_address_combo"`
	AgreeContactForSchedulingCombo NullString `tbl:"tbl_subject_contacts" json:"agree_contact_for_scheduling_combo"`
	Autopsy_contact                Bool       `tbl:"tbl_subject_contacts" json:"autopsy_contact"`
	First_name                     NullString `tbl:"tbl_subject_contacts" json:"first_name" validate:"required"`
	Middle_name                    NullString `tbl:"tbl_subject_contacts" json:"middle_name"`
	Last_name                      NullString `tbl:"tbl_subject_contacts" json:"last_name" validate:"required"`
	Salutation                     NullString `tbl:"tbl_subject_contacts" json:"salutation"`
	Include_in_email_blasts        NullBool   `tbl:"tbl_subject_contacts" json:"include_in_email_blasts"`
	Address_street1                NullString `tbl:"tbl_subject_contacts" json:"address_street1"`
	Address_street2                NullString `tbl:"tbl_subject_contacts" json:"address_street2"`
	Address_city                   NullString `tbl:"tbl_subject_contacts" json:"address_city"`
	Address_state                  NullString `tbl:"tbl_subject_contacts" json:"address_state"`
	Address_zip                    NullString `tbl:"tbl_subject_contacts" json:"address_zip"`
	HasDiffMailingAddress          NullBool   `tbl:"tbl_subject_contacts" json:"has_different_mailing_address"`
	Mailing_address_street1        NullString `tbl:"tbl_subject_contacts" json:"mailing_address_street1"`
	Mailing_address_street2        NullString `tbl:"tbl_subject_contacts" json:"mailing_address_street2"`
	Mailing_address_city           NullString `tbl:"tbl_subject_contacts" json:"mailing_address_city"`
	Mailing_address_state          NullString `tbl:"tbl_subject_contacts" json:"mailing_address_state"`
	Mailing_address_zip            NullString `tbl:"tbl_subject_contacts" json:"mailing_address_zip"`
	Comment                        NullString `tbl:"tbl_subject_contacts" json:"comment"`
	Email_primary                  NullString `tbl:"tbl_subject_contacts" json:"email_primary" validate:"required"`
	Email_secondary                NullString `tbl:"tbl_subject_contacts" json:"email_secondary"`
	Phone_primary                  NullString `tbl:"tbl_subject_contacts" json:"phone_primary"`
	Phone_primary_mobile           NullBool   `tbl:"tbl_subject_contacts" json:"phone_primary_mobile"`
	Phone_alt                      NullString `tbl:"tbl_subject_contacts" json:"phone_alt"`
	Phone_alt_mobile               NullBool   `tbl:"tbl_subject_contacts" json:"phone_alt_mobile"`
	Valid                          Bool       `json:"valid" validate:"omitempty"`
}

type ContactsAccessor interface {
	ReadBySubjectID(id int64) ([]Contacts, error)
	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
	Update(id int64, contacts Contacts, fields []string) (Contacts, error)
	Create(contacts Contacts) (Contacts, error)
	DeleteByID(id int64) error
}

func GetContactsRenderer(contacts []Contacts) render.Renderer {
	return &getRenderer[Contacts]{
		Data:           contacts,
		HTTPStatusCode: 200,
	}
}

func PostContactsRenderer(contacts Contacts) render.Renderer {
	return &patchRenderer[Contacts]{
		Data:           contacts,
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
