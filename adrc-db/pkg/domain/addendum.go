package domain

import (
	"github.com/go-chi/render"
)

type Addendum struct {
	ID                        int64      `json:"id" validate:"isdefault"`
	AdrcId                    NullInt64  `json:"adrcid"`
	DateOfBirth               NullDate   `json:"dob" validate:"omitempty"`
	Gender                    NullString `json:"gender"`
	Race                      NullString `json:"race"`
	MaritalStatus             NullString `json:"marital_status"`
	RaceAdditional            NullString `json:"race_additional"`
	Hispanic                  NullString `json:"hispanic"`
	SubjectRecID              NullInt64  `json:"subject_rec_id"`
	EducationLevel            NullInt64  `json:"education_level"`
	Language1                 NullString `json:"language_1"`
	Handedness                NullString `json:"handedness"`
	Nurse                     NullString `json:"nurse"`
	UDSyr                     NullInt64  `json:"uds_yr"`
	SubjectContactAddress1Zip NullString `json:"subject_contact_address1_zip"`
	Exam                      NullString `json:"exam"`
}

type AddendumAccessor interface {
	ReadByID(id int64) (Addendum, error)
}

func GetAddendumRenderer(addendums []Addendum) render.Renderer {
	return &getRenderer[Addendum]{
		Data:           addendums,
		HTTPStatusCode: 200,
	}
}
