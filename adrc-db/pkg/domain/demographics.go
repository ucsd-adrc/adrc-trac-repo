package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Demographics struct {
	ID                     	int64     	`json:"id" validate:"isdefault"`
	CreateDate             	time.Time 	`json:"create_date" validate:"omitempty"`
	CreateBy               	string    	`json:"create_by" validate:"required"`
	DateOfBirth            	NullDate    `json:"dob" validate:"omitempty"`
	SexAtBirth              string    	`json:"demographic_sex_at_birth"`
	Gender             		string    	`json:"demographic_gender"`
	MaritalStatus           string    	`json:"demographic_marital_status"`
	Handedness             	string    	`json:"demographic_handedness"`
	Occupation   			string  	`json:"subject_occupation"`
	Veteran 				string    	`json:"veteran"`
	Race       				string      `json:"demographic_race"`
	RaceAdditional      	string      `json:"demographic_race_additional"`
	Hispanic  				string      `json:"hispanic"`
	HispanicCountryOrigin   string  	`json:"demographic_country_origin"`
	EducationLevel       	int    		`json:"education_level"`
	EducationComment    	string    	`json:"education_comment"`
	EducationPotential      string  	`json:"education_potential"`
	Language1      			string  	`json:"demographic_language_1"`
	Language2     			string  	`json:"demographic_language_2"`
	Language3   			string  	`json:"demographic_language_3"`
	LanguageTesting   		string  	`json:"demographic_language_testing"`
	LanguageCaregiver		string		`json:"demographic_language_caregiver"`
	SubjectContactType		string		`json:"subject_contact_type"`
	Language1Degree			string		`json:"demographic_language_1_degree"`
	Language2Degree			string		`json:"demographic_language_2_degree"`
	Language3Degree			string		`json:"demographic_language_3_degree"`
}

type DemographicsAccessor interface {
	ReadByID(id int64) ([]Demographics, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
}

func GetDemographicsRenderer(demographics []Demographics) render.Renderer {
	return &getRenderer[Demographics]{
		Data:           demographics,
		HTTPStatusCode: 200,
	}
}

func PostDemographicsRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteDemographicsRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}