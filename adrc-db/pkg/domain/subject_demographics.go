package domain

import (
	"github.com/go-chi/render"
)

type SubjectDemographics struct {
	ID                     int64         `tbl:"tbl_subject" json:"id" validate:"isdefault"`
	FirstName              string        `tbl:"tbl_subject" json:"first_name" validate:"required"`
	MiddleName             string        `tbl:"tbl_subject" json:"middle_name"`
	LastName               string        `tbl:"tbl_subject" json:"last_name" validate:"required"`
	DateOfBirth            NullDate      `tbl:"tbl_subject" json:"dob" validate:"omitempty"`
	DOD                    NullDate      `tbl:"tbl_subject" json:"dod" validate:"omitempty"`
	Age                    NullInt64     `tbl:"tbl_subject" json:"age"`
	SexAtBirth             NullString    `tbl:"tbl_subject" json:"demographic_sex_at_birth"`
	Gender                 NullString    `tbl:"tbl_subject" json:"demographic_gender"`
	GenderOther            NullString    `tbl:"tbl_subject" json:"demographic_gender_other"`
	MaritalStatusCombo     NullString    `tbl:"tbl_subject" json:"demographic_marital_status_combo"`
	Handedness             NullString    `tbl:"tbl_subject" json:"demographic_handedness"`
	Occupation             NullString    `tbl:"tbl_subject" json:"subject_occupation"`
	Veteran                NullString    `tbl:"tbl_subject" json:"veteran"`
	Race                   NullStringArr `tbl:"tbl_subject" json:"demographic_race"`
	RaceAdditional         NullString    `tbl:"tbl_subject" json:"demographic_race_additional"`
	Hispanic               NullString    `tbl:"tbl_subject" json:"hispanic"`
	HispanicCountryOrigin  NullStringArr `tbl:"tbl_subject" json:"demographic_country_origin"`
	EducationLevel         NullInt64     `tbl:"tbl_subject" json:"education_level"`
	EducationHighest       NullString    `tbl:"tbl_subject" json:"education_highest"`
	Language1              NullString    `tbl:"tbl_subject" json:"demographic_language_1"`
	Language1Degree        NullString    `tbl:"tbl_subject" json:"demographic_language_1_degree"`
	Language2              NullString    `tbl:"tbl_subject" json:"demographic_language_2"`
	Language2Degree        NullString    `tbl:"tbl_subject" json:"demographic_language_2_degree"`
	Language3              NullString    `tbl:"tbl_subject" json:"demographic_language_3"`
	Language3Degree        NullString    `tbl:"tbl_subject" json:"demographic_language_3_degree"`
	LanguageTesting        NullString    `tbl:"tbl_subject" json:"demographic_language_testing"`
	LanguageCaregiver      NullString    `tbl:"tbl_subject" json:"demographic_language_caregiver"`
	SubjectContactType     NullString    `tbl:"tbl_subject" json:"subject_contact_type"`
	AgreementsLastReviewed NullDate      `tbl:"tbl_subject" json:"agreements_last_reviewed"`
}

type SubjectDemographicsAccessor interface {
	ReadByID(id int64) ([]SubjectDemographics, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)

	Update(id int64, subjectdemographics SubjectDemographics, fields []string) (SubjectDemographics, error)
	Create(subjectdemographics SubjectDemographics) (int64, error)
	DeleteByID(id int64) error
}

func GetSubjectDemographicsRenderer(subjectDemographics []SubjectDemographics) render.Renderer {
	return &getRenderer[SubjectDemographics]{
		Data:           subjectDemographics,
		HTTPStatusCode: 200,
	}
}

func PostSubjectDemographicsRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteSubjectDemographicsRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}

func PatchSubjectDemographicsRenderer(subjectdemographics SubjectDemographics) render.Renderer {
	return &patchRenderer[SubjectDemographics]{
		Data:           subjectdemographics,
		HTTPStatusCode: 200,
	}
}
