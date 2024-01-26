package domain

import (
	"database/sql"

	"github.com/go-chi/render"
)

type SubjectDemographics struct {
	ID                    int64          `json:"id" validate:"isdefault"`
	DateOfBirth           NullDate       `json:"dob" validate:"omitempty"`
	SexAtBirth            sql.NullString `json:"demographic_sex_at_birth"`
	Gender                sql.NullString `json:"demographic_gender"`
	MaritalStatus         sql.NullString `json:"demographic_marital_status"`
	Handedness            sql.NullString `json:"demographic_handedness"`
	Occupation            sql.NullString `json:"subject_occupation"`
	Veteran               sql.NullString `json:"veteran"`
	Race                  sql.NullString `json:"demographic_race"`
	RaceAdditional        sql.NullString `json:"demographic_race_additional"`
	Hispanic              sql.NullString `json:"hispanic"`
	HispanicCountryOrigin sql.NullString `json:"demographic_country_origin"`
	EducationLevel        sql.NullInt64  `json:"education_level"`
	EducationComment      sql.NullString `json:"education_comment"`
	Language1             sql.NullString `json:"demographic_language_1"`
	Language1Degree       sql.NullString `json:"demographic_language_1_degree"`
	Language2             sql.NullString `json:"demographic_language_2"`
	Language2Degree       sql.NullString `json:"demographic_language_2_degree"`
	Language3             sql.NullString `json:"demographic_language_3"`
	Language3Degree       sql.NullString `json:"demographic_language_3_degree"`
	LanguageTesting       sql.NullString `json:"demographic_language_testing"`
	LanguageCaregiver     sql.NullString `json:"demographic_language_caregiver"`
	SubjectContactType    sql.NullString `json:"subject_contact_type"`
}

type SubjectDemographicsAccessor interface {
	ReadByID(id int64) ([]SubjectDemographics, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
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
