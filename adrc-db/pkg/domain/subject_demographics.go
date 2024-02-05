package domain

import (
	"github.com/go-chi/render"
)

type SubjectDemographics struct {
	ID                    int64      `json:"id" validate:"isdefault"`
	DateOfBirth           NullDate   `json:"dob" validate:"omitempty"`
	SexAtBirth            NullString `json:"demographic_sex_at_birth"`
	Gender                NullString `json:"demographic_gender"`
	MaritalStatusCombo    NullString `json:"demographic_marital_status_combo"`
	Handedness            NullString `json:"demographic_handedness"`
	Occupation            NullString `json:"subject_occupation"`
	Veteran               NullString `json:"veteran"`
	Race                  NullString `json:"demographic_race"`
	RaceAdditional        NullString `json:"demographic_race_additional"`
	Hispanic              NullString `json:"hispanic"`
	HispanicCountryOrigin NullString `json:"demographic_country_origin"`
	EducationLevel        NullInt64  `json:"education_level"`
	EducationComment      NullString `json:"education_comment"`
	Language1             NullString `json:"demographic_language_1"`
	Language1Degree       NullString `json:"demographic_language_1_degree"`
	Language2             NullString `json:"demographic_language_2"`
	Language2Degree       NullString `json:"demographic_language_2_degree"`
	Language3             NullString `json:"demographic_language_3"`
	Language3Degree       NullString `json:"demographic_language_3_degree"`
	LanguageTesting       NullString `json:"demographic_language_testing"`
	LanguageCaregiver     NullString `json:"demographic_language_caregiver"`
	SubjectContactType    NullString `json:"subject_contact_type"`
}

type SubjectDemographicsAccessor interface {
	ReadByID(id int64) ([]SubjectDemographics, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)

	Update(id int64, subjectdemographics SubjectDemographics, fields []string) (SubjectDemographics, error)
	//Create(subjectdemographics SubjectDemographics) (int64, error)
	//DeleteByID(id int64) error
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
