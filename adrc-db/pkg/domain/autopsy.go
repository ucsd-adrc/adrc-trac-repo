package domain

import (
	"github.com/go-chi/render"
)

type Autopsy struct {
	ID                  int64      `json:"id" validate:"isdefault"`
	RegtryId            NullInt64  `json:"regtry_id"`
	FirstName           string     `json:"first_name" validate:"required"`
	MiddleName          NullString `json:"middle_name"`
	LastName            string     `json:"last_name" validate:"required"`
	DateOfBirth         NullDate   `json:"dob" validate:"omitempty"`
	Age                 NullInt64  `json:"age"`
	DOD                 NullDate   `json:"dod" validate:"omitempty"`
	SexAtBirth          NullString `json:"demographic_sex_at_birth"`
	Gender              NullString `json:"demographic_gender"`
	ContactFirstName    NullString `json:"contact_first_name"`
	ContactLastName     NullString `json:"contact_last_name"`
	ContactType         NullString `json:"contact_type"`
	ContactRelationship NullString `json:"relationship_with_subject"`
	AddressStreet1      NullString `json:"address_street1"`
	AddressStreet2      NullString `json:"address_street2"`
	AddressCity         NullString `json:"address_city"`
	AddressState        NullString `json:"address_state"`
	AddressZip          NullString `json:"address_zip"`
}

type AutopsyAccessor interface {
	ReadByID(id int64) (Autopsy, error)
}

func GetAutopsyRenderer(autopsies []Autopsy) render.Renderer {
	return &getRenderer[Autopsy]{
		Data:           autopsies,
		HTTPStatusCode: 200,
	}
}
