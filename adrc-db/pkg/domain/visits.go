package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Visits struct {
	ID           							int64       `json:"id" validate:"isdefault"`
	CreateDate   							time.Time   `json:"create_date" validate:"omitempty"`
	CreateBy     							string      `json:"create_by" validate:"required"`
	yr_in_study                            	int64       `json:"yr_in_study"`
    uds_yr                                  int64       `json:"uds_yr"`
    exam_date                               time.Time   `json:"exam_date"`
    visit_coordinator                       int64       `json:"visit_coordinator`
    neuro_date                              time.Time   `json:"neuro_date"`
    visit_md                            	int64       `json:"visit_md"`
    psych_date                           	time.Time   `json:"psych_date"`
    visit_psychometrist                     int64       `json:"visit_psychometrist"`
    biometrics_date                         time.Time   `json:"biometrics_date"`
    visit_biometrist                        int64       `json:"visit_biometrist"`
    ncrad_date_collected                    time.Time   `json:"ncrad_date_collected"`
    ncrad_date_sent                         time.Time   `json:"ncrad_date_sent"`
    local_lab_date_sent                     time.Time   `json:"local_lab_date_sent"`
    notes                                   string      `json:"notes"`
    diagnosis_call_made                     string      `json:"diagnosis_call_made"` // take a look later, docs want timestamp
    diagnosis_call_note                     string      `json:"diagnosis_call_note"`
    diagnosis_letter_sent                   string      `json:"diagnosis_letter_sent"` // take a look later, docs want timestamp
    feedback_letter_sent                    string      `json:"feedback_letter_sent"` // take a look later, docs want timestamp
    apt_letter_sent                         string      `json:"apt_letter_sent"` // take a look later, docs want timestamp
    visit_transportation_provided           bool        `json:"visit_transportation_provided"`
    compensation_made                       string      `json:"compensation_made"`
    compensation_note                       string      `json:"compensation_note"`
}

type VisitsAccessor interface {
	ReadBySubjectID(id int64) ([]Contacts, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
}

func GetVisitsRenderer(contacts []Contacts) render.Renderer {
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
