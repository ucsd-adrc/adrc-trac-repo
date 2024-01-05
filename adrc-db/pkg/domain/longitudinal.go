package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Longitudinal struct {
	ID           										int64       `json:"id" validate:"isdefault"`
	CreateDate   										time.Time   `json:"create_date" validate:"omitempty"`
	CreateBy     										string      `json:"create_by" validate:"required"`
	anniversary_mo                                      string		`json:"anniversary_mo"`
    anniversary_day                                     string		`json:"anniversary_day"`
    anniversary_yr                                      string		`json:"anniversary_yr"`
    next_appointment_mo                                 string		`json:"next_appointment_mo"`
    next_appointment_yr                                 string		`json:"next_appointment_yr"`
    visit_notes                                         string		`json:"visit_notes"`
    ftd_forms                                           string		`json:"ftd_forms"`
    dlb_forms                                           string		`json:"dlb_forms"`
    informant                                           int64		`json:"informant"`
    dual_language_testing_required                      bool		`json:"dual_language_testing_required"`
    demographic_procedure_agree_consent_autopsy_signed  string		`json:"demographic_procedure_agree_consent_autopsy_signed"`	
    demographic_procedure_agree_consent_imaging_signed  string		`json:"demographic_procedure_agree_consent_imaging_signed"`
    demographic_procedure_agree_lumbar_puncture_signed  string		`json:"demographic_procedure_agree_consent_imaging_signed"`
    demographic_consent_version                         string		`json:"demographic_consent_version"`
    demographic_consent_version_date                    time.Time	`json:"demographic_consent_version_date"`
    wants_diagnosis                                     string		`json:"wants_diagnosis"`
    wants_neuropsych                                    string		`json:"wants_neuropsych"`
    feedback_to                                         string		`json:"feedback_to"`
    feedback_by_email                                   string		`json:"feedback_by_email"`
    release_records_signed                              string		`json:"release_records_signed"`
    release_records_physician                           string 		`json:"release_records_physician"`
    subject_status_adrc_xfer                            bool		`json:"subject_status_adrc_xfer"`
    subject_status_adrc_xfer_name                       string		`json:"subject_status_adrc_xfer_name"`
}

type LongitudinalAccessor interface {
	ReadBySubjectID(id int64) ([]Longitudinal, error)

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
