package domain

import (
	"github.com/go-chi/render"
)

type Longitudinal struct {
	ID                                                int64      `tbl:"tbl_subject" json:"id" validate:"isdefault"`
	FirstName                                         string     `tbl:"tbl_subject" json:"first_name" validate:"required"`
	LastName                                          string     `tbl:"tbl_subject" json:"last_name" validate:"required"`
	DemographicConsentVersion                         NullString `tbl:"tbl_subject" json:"demographic_consent_version"`
	DemographicConsentVersionDate                     NullDate   `tbl:"tbl_subject" json:"demographic_consent_version_date" validate:"omitempty"`
	DemographicProcedureAgreeConsentAutopsySigned     NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_autopsy_signed"`
	DemographicProcedureAgreeConsentAutopsySignedDate NullDate   `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_autopsy_signed_date"`
	DemographicProcedureAgreeConsentImagingSigned     NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_signed"`
	DemographicProcedureAgreeLumbarPunctureSigned     NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture_signed"`
	WantsDiagnosis                                    NullString `tbl:"tbl_subject" json:"wants_diagnosis"`
	WantsNeuropsych                                   NullString `tbl:"tbl_subject" json:"wants_neuropsych"`
	WantsBiomarker                                    NullString `tbl:"tbl_subject" json:"wants_biomarker"`
	FeedbackTo                                        NullString `tbl:"tbl_subject" json:"feedback_to"`
	FeedbackByEmail                                   NullString `tbl:"tbl_subject" json:"feedback_by_email"`
	ReleaseRecordsSigned                              NullString `tbl:"tbl_subject" json:"release_records_signed"`
	ReleaseRecordsClinician                           NullString `tbl:"tbl_subject" json:"release_records_clinician"`
	UdsRnrollmentDate                                 NullDate   `tbl:"tbl_subject" json:"uds_enrollment_date" validate:"omitempty"`
	UdsLastVisitDate                                  NullDate   `tbl:"tbl_subject" json:"uds_last_visit_date" validate:"omitempty"`
	UdsNextDate                                       NullDate   `tbl:"tbl_subject" json:"uds_next_date" validate:"omitempty"`
	StatusChangeDate                                  NullDate   `tbl:"tbl_subject" json:"status_change_date" validate:"omitempty"`
	ChangedUdsStatus                                  NullString `tbl:"tbl_subject" json:"changed_uds_status"`
	SubjectStatusAdrcXfer                             NullString `tbl:"tbl_subject" json:"subject_status_adrc_xfer"`
	SubjectStatusAdrcXferDir                          NullString `tbl:"tbl_subject" json:"subject_status_adrc_xfer_direction"`
	SubjectStatusAdrcXferName                         NullString `tbl:"tbl_subject" json:"subject_status_adrc_xfer_name"`
	SchedulingNotes                                   NullString `tbl:"tbl_subject" json:"scheduling_notes"`
	VisitNotes                                        NullString `tbl:"tbl_subject" json:"visit_notes"`
	Informant                                         NullInt64  `tbl:"tbl_subject" json:"informant"`
	DualLanguageTestingRequired                       NullBool   `tbl:"tbl_subject" json:"dual_language_testing_required"`
	FtdForms                                          NullString `tbl:"tbl_subject" json:"ftd_forms"`
	DlbForms                                          NullString `tbl:"tbl_subject" json:"dlb_forms"`
	DownsModuleNeeded                                 NullString `tbl:"tbl_subject" json:"downs_module_needed"`
}

type LongitudinalAccessor interface {
	ReadBySubjectID(id int64) ([]Longitudinal, error)

	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
	Update(id int64, longitudinal Longitudinal, fields []string) (Longitudinal, error)
	Create(longitudinal Longitudinal) (int64, error)
	DeleteByID(id int64) error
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
