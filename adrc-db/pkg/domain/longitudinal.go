package domain

import (
	"github.com/go-chi/render"
)

type Longitudinal struct {
	ID                                                 int64      `tbl:"tbl_subject" json:"id" validate:"isdefault"`
	FirstName                                          string     `tbl:"tbl_subject" json:"first_name" validate:"required"`
	LastName                                           string     `tbl:"tbl_subject" json:"last_name" validate:"required"`
	Demographic_consent_version                        NullString `tbl:"tbl_subject" json:"demographic_consent_version"`
	Demographic_consent_version_date                   NullDate   `tbl:"tbl_subject" json:"demographic_consent_version_date" validate:"omitempty"`
	Demographic_procedure_agree_consent_autopsy_signed NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_autopsy_signed"`
	Demographic_procedure_agree_consent_imaging_signed NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_signed"`
	Demographic_procedure_agree_lumbar_puncture_signed NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture_signed"`
	Wants_diagnosis                                    NullString `tbl:"tbl_subject" json:"wants_diagnosis"`
	Wants_neuropsych                                   NullString `tbl:"tbl_subject" json:"wants_neuropsych"`
	Feedback_to                                        NullString `tbl:"tbl_subject" json:"feedback_to"`
	Feedback_by_email                                  NullString `tbl:"tbl_subject" json:"feedback_by_email"`
	Release_records_signed                             NullString `tbl:"tbl_subject" json:"release_records_signed"`
	Release_records_physician                          NullString `tbl:"tbl_subject" json:"release_records_physician"`
	Uds_enrollment_date                                NullDate   `tbl:"tbl_subject" json:"uds_enrollment_date" validate:"omitempty"`
	Uds_last_visit_date                                NullDate   `tbl:"tbl_subject" json:"uds_last_visit_date" validate:"omitempty"`
	Uds_next_date                                      NullDate   `tbl:"tbl_subject" json:"uds_next_date" validate:"omitempty"`
	NiaStatus                                          NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo"`
	NiaStatusReason                                    NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_reason"`
	NiaStatusDate                                      NullDate   `tbl:"tbl_subject_referred" json:"subject_referred_status_date"`
	Subject_status_adrc_xfer                           NullBool   `tbl:"tbl_subject" json:"subject_status_adrc_xfer"`
	Subject_status_adrc_xfer_name                      NullString `tbl:"tbl_subject" json:"subject_status_adrc_xfer_name"`
	SchedulingNotes                                    NullString `tbl:"tbl_subject" json:"scheduling_notes"`
	Visit_notes                                        NullString `tbl:"tbl_subject" json:"visit_notes"`
	Informant                                          NullInt64  `tbl:"tbl_subject" json:"informant"`
	Dual_language_testing_required                     NullBool   `tbl:"tbl_subject" json:"dual_language_testing_required"`
	Ftd_forms                                          NullString `tbl:"tbl_subject" json:"ftd_forms"`
	Dlb_forms                                          NullString `tbl:"tbl_subject" json:"dlb_forms"`
	Another_affiliated_center                          NullString `tbl:"tbl_subject" json:"another_affiliated_center"`
	Transferred_to_and_from                            NullString `tbl:"tbl_subject" json:"transferred_to_and_from"`
	DownsModuleNeeded                                  NullString `tbl:"tbl_subject" json:"downs_module_needed"`
}

type LongitudinalAccessor interface {
	ReadBySubjectID(id int64) ([]Longitudinal, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
	Update(id int64, longitudinal Longitudinal, fields []string) (Longitudinal, error)
	Create(longitudinal Longitudinal) (int64, error)
	DeleteByID(id int64) error
	DeleteBySubjectID(subjID int64) error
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

func PatchLongitudinalRenderer(longitudinal Longitudinal) render.Renderer {
	return &patchRenderer[Longitudinal]{
		Data:           longitudinal,
		HTTPStatusCode: 200,
	}
}
