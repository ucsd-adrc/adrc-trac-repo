package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Visits struct {
	ID           							int64       `json:"id" validate:"isdefault"`
	CreateDate   							time.Time   `json:"create_date" validate:"omitempty"`
	CreateBy     							string      `json:"create_by" validate:"required"`
    SubjectID                               int64       `json:"subject_id"`
	Yr_in_study                            	int64       `json:"yr_in_study"`
    Uds_yr                                  int64       `json:"uds_yr"`
    Exam_date                               time.Time   `json:"exam_date"`
    Visit_coordinator                       int64       `json:"visit_coordinator"`
    Neuro_date                              time.Time   `json:"neuro_date"`
    Visit_md                            	int64       `json:"visit_md"`
    Psych_date                           	time.Time   `json:"psych_date"`
    Visit_psychometrist                     int64       `json:"visit_psychometrist"`
    Biometrics_date                         time.Time   `json:"biometrics_date"`
    Visit_biometrist                        int64       `json:"visit_biometrist"`
    Ncrad_date_collected                    time.Time   `json:"ncrad_date_collected"`
    Ncrad_date_sent                         time.Time   `json:"ncrad_date_sent"`
    Local_lab_date_sent                     time.Time   `json:"local_lab_date_sent"`
    Notes                                   string      `json:"notes"`
    Diagnosis_call_made                     string      `json:"diagnosis_call_made"` // take a look later, docs want timestamp
    Diagnosis_call_note                     string      `json:"diagnosis_call_note"`
    Diagnosis_letter_sent                   string      `json:"diagnosis_letter_sent"` // take a look later, docs want timestamp
    Feedback_letter_sent                    string      `json:"feedback_letter_sent"` // take a look later, docs want timestamp
    Apt_letter_sent                         string      `json:"apt_letter_sent"` // take a look later, docs want timestamp
    Visit_transportation_provided           bool        `json:"visit_transportation_provided"`
    Compensation_made                       string      `json:"compensation_made"`
    Compensation_note                       string      `json:"compensation_note"`
}

type VisitsAccessor interface {
	ReadBySubjectID(id int64) ([]Visits, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
}

func GetVisitsRenderer(visits []Visits) render.Renderer {
	return &getRenderer[Visits]{
		Data:           visits,
		HTTPStatusCode: 200,
	}
}

func PostVisitsRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteVisitsRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
