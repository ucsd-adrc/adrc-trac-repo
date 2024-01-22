package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectRegistry struct {
	ID                                          int64     `json:"id" validate:"isdefault"`
	CreateDate                                  time.Time `json:"create_date" validate:"omitempty"`
	CreateBy                                    string    `json:"create_by" validate:"omitempty"`
	SubjectID                                   int64     `json:"subject_id" validate:"required"`
	NACCID                                      string    `json:"naccid"`
	GUID                                        string    `json:"guid"`
	UCSDMRN                                     string    `json:"ucsd_mrn"`
	ConsentRegistryOnFile                       string    `json:"consent_registry_on_file"`
	ConsentVersion                              string    `json:"demographic_consent_version"`
	ConsentVersionDate                          NullDate  `json:"demographic_consent_version_date"`
	WantsDiagnosis                              string    `json:"wants_diagnosis"`
	WantsNeuropsych                             string    `json:"wants_neuropsych"`
	FeedbackTo                                  string    `json:"feedback_to"`
	FeedbackByEmail                             string    `json:"feedback_by_email"`
	StatusOfRegistry                            string    `json:"status_of_registry_protocol"`
	StatusDate                                  NullDate  `json:"status_date"`
	EnrollmentDate                              NullDate  `json:"enrollment_date"`
	ProcedureConsentAutopsy                     string    `json:"demographic_procedure_consent_autopsy"`
	ProcedureAgreeConsentAutopsySigned          string    `json:"demographic_procedure_agree_consent_autopsy_signed"`
	ProcedureConsentAutopsyEyes                 string    `json:"demographic_procedure_consent_autopsy_eyes"`
	ProcedureConsentAutopsyChord                string    `json:"demographic_procedure_consent_autopsy_chord"`
	MortuaryPlans                               string    `json:"mortuary_plans"`
	ProcedureAgreeConsentExperimentalMedication string    `json:"demographic_procedure_agree_experimental_medication"`
	ProcedureAgreeConsentImaging                string    `json:"demographic_procedure_agree_consent_imaging"`
	ProcedureAgreeConsentImagingSigned          string    `json:"demographic_procedure_agree_consent_imaging_signed"`
	ProcedureAgreeConsentImagingCon             string    `json:"demographic_procedure_agree_consent_imaging_con"`
	ProcedureAgreeConsentImagingNote            string    `json:"demographic_procedure_agree_consent_imaging_note"`
	ProcedureAgreeLumbarPuncture                string    `json:"demographic_procedure_agree_lumbar_puncture"`
	ProcedureAgreeLumbarPunctureSigned          string    `json:"demographic_procedure_agree_lumbar_puncture_signed"`
	ProcedureAgreeLumbarPunctureCon             string    `json:"demographic_procedure_agree_lumbar_puncture_con"`
	ProcedureAgreeConsentLumbarPunctureNote     string    `json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	ProcedureAgreeConsentAmyloidImaging         string    `json:"demographic_procedure_agree_consent_amyloid_imaging"`
	ProcedureAgreeConsentAmyloidImagingCon      string    `json:"demographic_procedure_agree_consent_amyloid_imaging_con"`
	ProcedureAgreeConsentPetNote                string    `json:"demographic_procedure_agree_consent_pet_note"`
	ProcedureAgreeConsentSaliva                 string    `json:"demographic_procedure_agree_consent_saliva"`
	ProcedureAgreeConsentSalivaCon              string    `json:"demographic_procedure_agree_consent_saliva_con"`
	ProcedureAgreeConsentSalivaNote             string    `json:"demographic_procedure_agree_consent_saliva_note"`
	AgreeOutsideContact                         string    `json:"demographic_agree_outside_contact"`
	AgreeConsentSurrogateSigned                 string    `json:"demographic_agree_consent_surrogate_signed"`
	SurrogateDate                               string    `json:"surrogate_date"`
	ProcedureAgreeConsentStool                  string    `json:"demographic_procedure_agree_consent_stool"`
	ProcedureAgreeConsentSkinPunch              string    `json:"demographic_procedure_agree_consent_skin_punch"`
	ProcedureAgreeConsentTcdPwv                 string    `json:"demographic_procedure_agree_consent_tcd_pwv"`
	Veteran                                     string    `json:"demographic_veteran"`
	ConsentCaregiver                            string    `json:"demographic_consent_caregiver"`
	ReleaseRecordsSigned                        string    `json:"release_records_signed"`
	ReleaseRecordsPhysician                     string    `json:"release_records_physician"`
	ConsentComment                              string    `json:"demographic_consent_comment"`
	ConsentHomebound                            bool      `json:"consents_homebound"`
	AccessToTransportation                      bool      `json:"demographic_access_to_transportation"`
	AgreeToReleaseAddressToDriver               bool      `json:"demographic_agree_to_release_address_to_driver"`
	StudyPartner                                string    `json:"demographic_study_partner"`
	StudyPartnerRegistryID                      int       `json:"demographic_study_partner_registry_id"`
	VIP                                         string    `json:"demographic_vip"`
	DOD                                         NullDate  `json:"dod"`
	TimeDied                                    string    `json:"time_died"`
	CauseOfDeath                                string    `json:"cause_of_death"`
	WhereDied                                   string    `json:"where_died"`
	Autopsy                                     string    `json:"autopsy"`
	AutopsyLetterDateSent                       NullDate  `json:"autopsy_letter_date_sent"`
	ProcedureAgreeBodyDonation                  string    `json:"demographic_procedure_agree_body_donation"`
	PathID                                      string    `json:"path_id"`
	SympathyLetterDateSent                      NullDate  `json:"sympathy_letter_date_sent"`
	NonADCAutopsy                               bool      `json:"non_adc_autopsy"`
	DeathAutopsyNotes                           string    `json:"death_autopsy_notes"`
}

type SubjectRegistryAccessor interface {
	ReadBySubjectID(subject_id int64) ([]SubjectRegistry, error)

	//GetTableCount() (int64, error)
	//GetMaxID() (int64, error)
}

func GetSubjectRegistryRenderer(subjectRegistry []SubjectRegistry) render.Renderer {
	return &getRenderer[SubjectRegistry]{
		Data:           subjectRegistry,
		HTTPStatusCode: 200,
	}
}

func PostSubjectRegistryRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteSubjectRegistryRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
