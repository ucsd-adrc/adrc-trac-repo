package domain

import (
	"database/sql"

	"github.com/go-chi/render"
)

type Longitudinal struct {
	ID                                                 int64          `json:"id" validate:"isdefault"`
	Demographic_consent_version                        sql.NullString `json:"demographic_consent_version"`
	Demographic_consent_version_date                   NullDate       `json:"demographic_consent_version_date" validate:"omitempty"`
	Demographic_procedure_agree_consent_autopsy_signed sql.NullString `json:"demographic_procedure_agree_consent_autopsy_signed"`
	Demographic_procedure_agree_consent_imaging_signed sql.NullString `json:"demographic_procedure_agree_consent_imaging_signed"`
	Demographic_procedure_agree_lumbar_puncture_signed sql.NullString `json:"demographic_procedure_agree_lumbar_puncture_signed"`
	Wants_diagnosis                                    sql.NullString `json:"wants_diagnosis"`
	Wants_neuropsych                                   sql.NullString `json:"wants_neuropsych"`
	Feedback_to                                        sql.NullString `json:"feedback_to"`
	Feedback_by_email                                  sql.NullString `json:"feedback_by_email"`
	Release_records_signed                             sql.NullString `json:"release_records_signed"`
	Release_records_physician                          sql.NullString `json:"release_records_physician"`
	Anniversary_mo                                     sql.NullString `json:"anniversary_mo"`
	Anniversary_day                                    sql.NullString `json:"anniversary_day"`
	Anniversary_yr                                     sql.NullString `json:"anniversary_yr"`
	Next_appointment_mo                                sql.NullString `json:"next_appointment_mo"`
	Next_appointment_yr                                sql.NullString `json:"next_appointment_yr"`
	// + NiaStatus
	// + NiaStatusReason
	// + NiaStatusDate
	Subject_status_adrc_xfer      sql.NullBool   `json:"subject_status_adrc_xfer"`
	Subject_status_adrc_xfer_name sql.NullString `json:"subject_status_adrc_xfer_name"`
	// + SchedlingNotes
	// + AdrcYear
	// + VisitLocation
	Visit_notes                    sql.NullString `json:"visit_notes"`
	Informant                      sql.NullInt64  `json:"informant"`
	Dual_language_testing_required sql.NullBool   `json:"dual_language_testing_required"`
	Ftd_forms                      sql.NullString `json:"ftd_forms"`
	Dlb_forms                      sql.NullString `json:"dlb_forms"`
	// + DownsModuleNeeded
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
