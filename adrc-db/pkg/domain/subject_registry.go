package domain

import (
	"github.com/go-chi/render"
)

type SubjectRegistry struct {
	ID                                          int64      `json:"id" validate:"isdefault"`
	NACCID                                      NullString `json:"naccid"`
	GUID                                        NullString `json:"guid"`
	UCSDMRN                                     NullString `json:"ucsd_mrn"`
	VIP                                         NullString `json:"demographic_vip"`
	StatusOfRegistry                            NullString `json:"status_of_registry_protocol"`
	EnrollmentDate                              NullDate   `json:"enrollment_date"`
	StatusDate                                  NullDate   `json:"status_date"`
	StudyPartner                                NullString `json:"demographic_study_partner"`
	StudyPartnerRegistryID                      NullInt64  `json:"demographic_study_partner_registry_id" validate:"omitempty"`
	ConsentCaregiver                            NullString `json:"demographic_consent_caregiver"`
	AgreeConsentSurrogateSigned                 NullString `json:"demographic_agree_consent_surrogate_signed"`
	SurrogateDate                               NullString `json:"surrogate_date"`
	ConsentHomebound                            bool       `json:"consents_homebound"`
	AccessToTransportation                      bool       `json:"demographic_access_to_transportation"`
	AgreeToReleaseAddressToDriver               bool       `json:"demographic_agree_to_release_address_to_driver"`
	AgreeOutsideContact                         NullString `json:"demographic_agree_outside_contact"`
	ProcedureAgreeConsentExperimentalMedication NullString `json:"demographic_procedure_agree_experimental_medication"`
	ProcedureConsentAutopsy                     NullString `json:"demographic_procedure_consent_autopsy"`
	ProcedureConsentAutopsyEyes                 NullString `json:"demographic_procedure_consent_autopsy_eyes"`
	ProcedureConsentAutopsyChord                NullString `json:"demographic_procedure_consent_autopsy_chord"`
	ProcedureAgreeConsentImaging                NullString `json:"demographic_procedure_agree_consent_imaging"`
	ProcedureAgreeConsentImagingCon             NullString `json:"demographic_procedure_agree_consent_imaging_con"`
	ProcedureAgreeConsentImagingNote            NullString `json:"demographic_procedure_agree_consent_imaging_note"`
	ProcedureAgreeLumbarPuncture                NullString `json:"demographic_procedure_agree_lumbar_puncture"`
	ProcedureAgreeLumbarPunctureCon             NullString `json:"demographic_procedure_agree_lumbar_puncture_con"`
	ProcedureAgreeConsentLumbarPunctureNote     NullString `json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	ProcedureAgreeConsentAmyloidImaging         NullString `json:"demographic_procedure_agree_consent_amyloid_imaging"`
	ProcedureAgreeConsentAmyloidImagingCon      NullString `json:"demographic_procedure_agree_consent_amyloid_imaging_con"`
	ProcedureAgreeConsentPetNote                NullString `json:"demographic_procedure_agree_consent_pet_note"`
	ProcedureAgreeConsentSaliva                 NullString `json:"demographic_procedure_agree_consent_saliva"`
	ProcedureAgreeConsentSalivaCon              NullString `json:"demographic_procedure_agree_consent_saliva_con"`
	ProcedureAgreeConsentSalivaNote             NullString `json:"demographic_procedure_agree_consent_saliva_note"`
	ProcedureAgreeConsentStool                  NullString `json:"demographic_procedure_agree_consent_stool"`
	ProcedureAgreeConsentSkinPunch              NullString `json:"demographic_procedure_agree_consent_skin_punch"`
	ProcedureAgreeConsentTcdPwv                 NullString `json:"demographic_procedure_agree_consent_tcd_pwv"`
	ConsentComment                              NullString `json:"demographic_consent_comment"`
	DOD                                         NullDate   `json:"dod"`
	TimeDied                                    NullString `json:"time_died"`
	CauseOfDeath                                NullString `json:"cause_of_death"`
	WhereDied                                   NullString `json:"where_died"`
	Autopsy                                     NullString `json:"autopsy"`
	AutopsyLetterDateSent                       NullDate   `json:"autopsy_letter_date_sent"`
	SympathyLetterDateSent                      NullDate   `json:"sympathy_letter_date_sent"`
	ProcedureAgreeBodyDonation                  NullString `json:"demographic_procedure_agree_body_donation"`
	PathID                                      NullString `json:"path_id"`
	NonADCAutopsy                               bool       `json:"non_adc_autopsy"`
	DeathAutopsyNotes                           NullString `json:"death_autopsy_notes"`
	// ConsentRegistryOnFile NullString `json:"consent_registry_on_file"`
	// MortuaryPlans         NullString `json:"mortuary_plans"`
}

type SubjectRegistryAccessor interface {
	ReadBySubjectID(subject_id int64) ([]SubjectRegistry, error)

	Update(id int64, subjectRegistry SubjectRegistry, fields []string) (SubjectRegistry, error)
	Create(subjectRegistry SubjectRegistry) (int64, error)
	DeleteByID(id int64) error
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

func PatchSubjectRegistryRenderer(subjectRegistry SubjectRegistry) render.Renderer {
	return &patchRenderer[SubjectRegistry]{
		Data:           subjectRegistry,
		HTTPStatusCode: 200,
	}
}
