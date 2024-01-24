package domain

import (
	"database/sql"

	"github.com/go-chi/render"
)

type SubjectRegistry struct {
	ID                                          int64          `json:"id" validate:"isdefault"`
	NACCID                                      sql.NullString `json:"naccid"`
	GUID                                        sql.NullString `json:"guid"`
	UCSDMRN                                     sql.NullString `json:"ucsd_mrn"`
	VIP                                         sql.NullString `json:"demographic_vip"`
	StatusOfRegistry                            sql.NullString `json:"status_of_registry_protocol"`
	EnrollmentDate                              NullDate       `json:"enrollment_date"`
	StatusDate                                  NullDate       `json:"status_date"`
	StudyPartner                                sql.NullString `json:"demographic_study_partner"`
	StudyPartnerRegistryID                      sql.NullInt64  `json:"demographic_study_partner_registry_id" validate:"omitempty"`
	ConsentCaregiver                            sql.NullString `json:"demographic_consent_caregiver"`
	AgreeConsentSurrogateSigned                 sql.NullString `json:"demographic_agree_consent_surrogate_signed"`
	SurrogateDate                               sql.NullString `json:"surrogate_date"`
	ConsentHomebound                            bool           `json:"consents_homebound"`
	AccessToTransportation                      bool           `json:"demographic_access_to_transportation"`
	AgreeToReleaseAddressToDriver               bool           `json:"demographic_agree_to_release_address_to_driver"`
	AgreeOutsideContact                         sql.NullString `json:"demographic_agree_outside_contact"`
	ProcedureAgreeConsentExperimentalMedication sql.NullString `json:"demographic_procedure_agree_experimental_medication"`
	ProcedureConsentAutopsy                     sql.NullString `json:"demographic_procedure_consent_autopsy"`
	ProcedureConsentAutopsyEyes                 sql.NullString `json:"demographic_procedure_consent_autopsy_eyes"`
	ProcedureConsentAutopsyChord                sql.NullString `json:"demographic_procedure_consent_autopsy_chord"`
	ProcedureAgreeConsentImaging                sql.NullString `json:"demographic_procedure_agree_consent_imaging"`
	ProcedureAgreeConsentImagingCon             sql.NullString `json:"demographic_procedure_agree_consent_imaging_con"`
	ProcedureAgreeConsentImagingNote            sql.NullString `json:"demographic_procedure_agree_consent_imaging_note"`
	ProcedureAgreeLumbarPuncture                sql.NullString `json:"demographic_procedure_agree_lumbar_puncture"`
	ProcedureAgreeLumbarPunctureCon             sql.NullString `json:"demographic_procedure_agree_lumbar_puncture_con"`
	ProcedureAgreeConsentLumbarPunctureNote     sql.NullString `json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	ProcedureAgreeConsentAmyloidImaging         sql.NullString `json:"demographic_procedure_agree_consent_amyloid_imaging"`
	ProcedureAgreeConsentAmyloidImagingCon      sql.NullString `json:"demographic_procedure_agree_consent_amyloid_imaging_con"`
	ProcedureAgreeConsentPetNote                sql.NullString `json:"demographic_procedure_agree_consent_pet_note"`
	ProcedureAgreeConsentSaliva                 sql.NullString `json:"demographic_procedure_agree_consent_saliva"`
	ProcedureAgreeConsentSalivaCon              sql.NullString `json:"demographic_procedure_agree_consent_saliva_con"`
	ProcedureAgreeConsentSalivaNote             sql.NullString `json:"demographic_procedure_agree_consent_saliva_note"`
	ProcedureAgreeConsentStool                  sql.NullString `json:"demographic_procedure_agree_consent_stool"`
	ProcedureAgreeConsentSkinPunch              sql.NullString `json:"demographic_procedure_agree_consent_skin_punch"`
	ProcedureAgreeConsentTcdPwv                 sql.NullString `json:"demographic_procedure_agree_consent_tcd_pwv"`
	ConsentComment                              sql.NullString `json:"demographic_consent_comment"`
	DOD                                         NullDate       `json:"dod"`
	TimeDied                                    sql.NullString `json:"time_died"`
	CauseOfDeath                                sql.NullString `json:"cause_of_death"`
	WhereDied                                   sql.NullString `json:"where_died"`
	Autopsy                                     sql.NullString `json:"autopsy"`
	AutopsyLetterDateSent                       NullDate       `json:"autopsy_letter_date_sent"`
	SympathyLetterDateSent                      NullDate       `json:"sympathy_letter_date_sent"`
	ProcedureAgreeBodyDonation                  sql.NullString `json:"demographic_procedure_agree_body_donation"`
	PathID                                      sql.NullString `json:"path_id"`
	NonADCAutopsy                               bool           `json:"non_adc_autopsy"`
	DeathAutopsyNotes                           sql.NullString `json:"death_autopsy_notes"`
	// ConsentRegistryOnFile sql.NullString `json:"consent_registry_on_file"`
	// MortuaryPlans         sql.NullString `json:"mortuary_plans"`
}

type SubjectRegistryAccessor interface {
	ReadBySubjectID(subject_id int64) ([]SubjectRegistry, error)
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
