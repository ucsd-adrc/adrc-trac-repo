package domain

import (
	"github.com/go-chi/render"
)

type Autopsy struct {
	ID                  int64      `json:"id" validate:"isdefault"`
	AdrcLongId          NullInt64  `json:"adrc_long_id"`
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
	AddressStreet1      NullString `json:"mailing_address_street1"`
	AddressStreet2      NullString `json:"mailing_address_street2"`
	AddressCity         NullString `json:"mailing_address_city"`
	AddressState        NullString `json:"mailing_address_state"`
	AddressZip          NullString `json:"mailing_address_zip"`
	TimeDied            NullString `json:"time_died" validate:"omitempty"`
	CauseOfDeath        NullString `json:"cause_of_death" validate:"omitempty"`
	WhereDied           NullString `json:"where_died" validate:"omitempty"`
	DeathAutopsyNotes   NullString `json:"death_autopsy_notes" validate:"omitempty"`
	PatientType         NullString `json:"patient_type"`
	PatientTypeNotes    NullString `json:"patient_type_notes"`
	MortuaryPlans       NullString `json:"mortuary_plans"`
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
