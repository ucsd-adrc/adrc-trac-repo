package domain

import (
	"github.com/go-chi/render"
)

type Visits struct {
	ID                            int64      `json:"id" validate:"isdefault"`
	SubjectID                     int64      `json:"subject_id" validate:"required"`
	Yr_in_study                   int64      `json:"yr_in_study"`
	Uds_yr                        int64      `json:"uds_yr"`
	Exam_date                     NullDate   `json:"exam_date" validate:"omitempty"`
	Visit_coordinator             int64      `json:"visit_coordinator"`
	Coordinator_loc               NullString `json:"coordinator_location" validate:"omitempty"`
	Neuro_date                    NullDate   `json:"neuro_date" validate:"omitempty"`
	Visit_md                      int64      `json:"visit_md"`
	MD_loc                        NullString `json:"md_location" validate:"omitempty"`
	Psych_date                    NullDate   `json:"psych_date" validate:"omitempty"`
	Visit_psychometrist           int64      `json:"visit_psychometrist"`
	Psych_loc                     NullString `json:"psychometrist_location" validate:"omitempty"`
	Biometrics_date               NullDate   `json:"biometrics_date" validate:"omitempty"`
	Visit_biometrist              int64      `json:"visit_biometrist"`
	Ncrad_date_collected          NullDate   `json:"ncrad_date_collected" validate:"omitempty"`
	Ncrad_date_sent               NullDate   `json:"ncrad_date_sent" validate:"omitempty"`
	Local_lab_date_sent           NullDate   `json:"local_lab_date_sent" validate:"omitempty"`
	Notes                         string     `json:"notes"`
	Diagnosis_call_date           NullDate   `json:"diagnosis_call_date"`
	Diagnosis_call_clinician      NullString `json:"diagnosis_call_clinician"`
	Diagnosis_call_note           string     `json:"diagnosis_call_note"`
	Diagnosis_letter_send_date    NullDate   `json:"diagnosis_letter_send_date"`
	Feedback_letter_send_date     NullDate   `json:"feedback_letter_send_date"`
	Apt_letter_send_date          NullDate   `json:"apt_letter_send_date"`
	Visit_transportation_provided NullBool   `json:"visit_transportation_provided"`
	Compensation_made             string     `json:"compensation_made"`
	Compensation_note             string     `json:"compensation_note"`
}

type VisitsAccessor interface {
	ReadBySubjectID(id int64) ([]Visits, error)
	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
	Update(id int64, visits Visits, fields []string) (Visits, error)
	Create(visits Visits) (Visits, error)
	DeleteByID(id int64) error
}

func GetVisitsRenderer(visits []Visits) render.Renderer {
	return &getRenderer[Visits]{
		Data:           visits,
		HTTPStatusCode: 200,
	}
}

func PostVisitsRenderer(visits Visits) render.Renderer {
	return &patchRenderer[Visits]{
		Data:           visits,
		HTTPStatusCode: 201,
	}
}

func PatchVisitsRenderer(visits Visits) render.Renderer {
	return &patchRenderer[Visits]{
		Data:           visits,
		HTTPStatusCode: 200,
	}
}

func DeleteVisitsRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
