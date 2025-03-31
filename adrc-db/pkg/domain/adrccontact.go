package domain

import (
	"github.com/go-chi/render"
)

type Adrccontact struct {
	ID                       int64      `json:"id" validate:"isdefault"`
	AdrcLongId               NullInt64  `json:"adrc_long_id"`
	ADRCVis                  NullInt64  `json:"adrc_visit"`
	CreateDate               NullDate   `json:"create_date" validate:"omitempty"`
	DateOfBirth              NullDate   `json:"dob" validate:"omitempty"`
	SubjectName              NullString `json:"subject_name"`
	VisitNumber              NullInt64  `json:"visit_number"`
	AppointmentDate          NullDate   `json:"appointment_date"`
	NeuroDate                NullDate   `json:"neuro_date"`
	FacilitatingProgramCombo NullString `json:"facilitating_program_combo"`
	AddressStreet1           NullString `json:"address_street_1"`
	AddressStreet2           NullString `json:"address_street_2"`
	AddressCity              NullString `json:"address_city"`
	AddressState             NullString `json:"address_state"`
	AddressZip               NullString `json:"address_zip"`
	HomePhone                NullString `json:"home_phone"`
	OfficePhone              NullString `json:"office_phone"`
	OtherPhone               NullString `json:"other_phone"`
	Email                    NullString `json:"email"`
	SubjectAgreeContact      NullString `json:"subject_agree_contact"`
	LanguageTesting          NullString `json:"language_testing"`
	DualLanguageTesting      NullBool   `json:"dual_language_testing_required"`
	VisitType                NullString `json:"visit_type"`
	Language1                NullString `json:"language_1"`
	Language1Degree          NullString `json:"language_1_degree"`
	Language2                NullString `json:"language_2"`
	Language2Degree          NullString `json:"language_2_degree"`
	ReferralSourceOther      NullString `json:"referral_source_combo"`
	ContactType              NullString `json:"contact_type"`
	InformantName            NullString `json:"informant_name"`
	InformantRelationship    NullString `json:"informant_relationship"`
	InformantDuration        NullString `json:"informant_duration"`
	InformantAddressStreet1  NullString `json:"informant_address_street1"`
	InformantAddressStreet2  NullString `json:"informant_address_street2"`
	InformantAddressCity     NullString `json:"informant_address_city"`
	InformantAddressState    NullString `json:"informant_address_state"`
	InformantAddressZip      NullString `json:"informant_address_zip"`
	InformantHomePhone       NullString `json:"informant_home_phone"`
	InformantOfficePhone     NullString `json:"informant_office_phone"`
	InformantOtherPhone      NullString `json:"informant_other_phone"`
	InformantEmail           NullString `json:"informant_email"`
	InformantAgreeContact    NullString `json:"informant_agree_contact"`
	NextOfKinName            NullString `json:"next_of_kin_name"`
	NextOfKinRelationship    NullString `json:"next_of_kin_relationship"`
	NextOfKinDuration        NullString `json:"next_of_kin_duration"`
	NextOfKinAddressStreet1  NullString `json:"next_of_kin_address_street1"`
	NextOfKinAddressStreet2  NullString `json:"next_of_kin_address_street2"`
	NextOfKinAddressCity     NullString `json:"next_of_kin_address_city"`
	NextOfKinAddressState    NullString `json:"next_of_kin_address_state"`
	NextOfKinAddressZip      NullString `json:"next_of_kin_address_zip"`
	NextOfKinHomePhone       NullString `json:"next_of_kin_home_phone"`
	NextOfKinOfficePhone     NullString `json:"next_of_kin_office_phone"`
	NextOfKinOtherPhone      NullString `json:"next_of_kin_other_phone"`
	NextOfKinEmail           NullString `json:"next_of_kin_email"`
	NextOfKinAgreeContact    NullString `json:"next_of_kin_agree_contact"`
	FTDModuleNeeded          NullString `json:"ftd_module_needed"`
}

type AdrccontactAccessor interface {
	ReadByID(id int64) (Adrccontact, error)
}

func GetAdrccontactRenderer(adrccontacts []Adrccontact) render.Renderer {
	return &getRenderer[Adrccontact]{
		Data:           adrccontacts,
		HTTPStatusCode: 200,
	}
}
