package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Longitudinal struct {
	ID                                                 int64     `json:"id" validate:"isdefault"`
	CreateDate                                         time.Time `json:"create_date" validate:"omitempty"`
	CreateBy                                           string    `json:"create_by" validate:"omitempty"`
	Anniversary_mo                                     string    `json:"anniversary_mo"`
	Anniversary_day                                    string    `json:"anniversary_day"`
	Anniversary_yr                                     string    `json:"anniversary_yr"`
	Next_appointment_mo                                string    `json:"next_appointment_mo"`
	Next_appointment_yr                                string    `json:"next_appointment_yr"`
	Visit_notes                                        string    `json:"visit_notes"`
	Ftd_forms                                          string    `json:"ftd_forms"`
	Dlb_forms                                          string    `json:"dlb_forms"`
	Informant                                          int64     `json:"informant"`
	Dual_language_testing_required                     bool      `json:"dual_language_testing_required"`
	Demographic_procedure_agree_consent_autopsy_signed string    `json:"demographic_procedure_agree_consent_autopsy_signed"`
	Demographic_procedure_agree_consent_imaging_signed string    `json:"demographic_procedure_agree_consent_imaging_signed"`
	Demographic_procedure_agree_lumbar_puncture_signed string    `json:"demographic_procedure_agree_lumbar_puncture_signed"`
	Demographic_consent_version                        string    `json:"demographic_consent_version"`
	Demographic_consent_version_date                   NullDate  `json:"demographic_consent_version_date" validate:"omitempty"`
	Wants_diagnosis                                    string    `json:"wants_diagnosis"`
	Wants_neuropsych                                   string    `json:"wants_neuropsych"`
	Feedback_to                                        string    `json:"feedback_to"`
	Feedback_by_email                                  string    `json:"feedback_by_email"`
	Release_records_signed                             string    `json:"release_records_signed"`
	Release_records_physician                          string    `json:"release_records_physician"`
	Subject_status_adrc_xfer                           bool      `json:"subject_status_adrc_xfer"`
	Subject_status_adrc_xfer_name                      string    `json:"subject_status_adrc_xfer_name"`
}

type LongitudinalAccessor interface {
	ReadByID(id int64) ([]Longitudinal, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
}

func GetLongitudinalRenderer(longitudinal []Longitudinal) render.Renderer {
	return &getRenderer[Longitudinal]{
		Data:           longitudinal,
		HTTPStatusCode: 200,
	}
}

func PostLongitudinalRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteLongitudinalRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
