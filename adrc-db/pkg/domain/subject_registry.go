package domain

import (
	"github.com/go-chi/render"
)

type SubjectRegistry struct {
	ID                                          int64      `tbl:"tbl_subject" db:"id" json:"subject_id" validate:"required"`
	ExcludeAll                                  NullBool   `tbl:"tbl_recruitment" json:"exclude_all_protocols" validate:"omitempty"`
	ExcludeProtocolsDate                        NullDate   `tbl:"tbl_recruitment" json:"exclude_all_date" validate:"isdefault"`
	ExcludeProtocolsReason                      NullString `tbl:"tbl_recruitment" json:"exclude_all_reason" validate:"omitempty"`
	NACCID                                      NullString `tbl:"tbl_subject" json:"naccid" validate:"omitempty"`
	GUID                                        NullString `tbl:"tbl_subject" json:"guid" validate:"omitempty"`
	UCSDMRN                                     NullString `tbl:"tbl_subject" json:"ucsd_mrn" validate:"omitempty"`
	ProtocolID                                  int64      `tbl:"tbl_subject_referred" json:"protocol_id" validate:"omitempty"`
	Status                                      NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo" validate:"omitempty"`
	EnrollmentDate                              NullDate   `tbl:"tbl_subject_referred" json:"enrollment_date" validate:"isdefault"`
	StatusDate                                  NullDate   `tbl:"tbl_subject_referred" json:"subject_referred_status_date" validate:"omitempty"`
	StudyPartner                                NullString `tbl:"tbl_subject" json:"demographic_study_partner" validate:"omitempty"`
	StudyPartnerADRCLONGID                      NullInt64  `tbl:"tbl_subject" json:"demographic_study_partner_adrc_long_id" validate:"omitempty"`
	ConsentCaregiver                            NullString `tbl:"tbl_subject" json:"demographic_consent_caregiver" validate:"omitempty"`
	AgreeConsentSurrogateSigned                 NullString `tbl:"tbl_subject" json:"demographic_agree_consent_surrogate_signed" validate:"omitempty"`
	SurrogateDate                               NullDate   `tbl:"tbl_subject" json:"surrogate_date" validate:"omitempty"`
	SurrogateName                               NullString `tbl:"tbl_subject" json:"surrogate_name" validate:"omitempty"`
	ConsentHomebound                            NullBool   `tbl:"tbl_subject" json:"consents_homebound" validate:"omitempty"`
	AccessToTransportation                      NullBool   `tbl:"tbl_subject" json:"demographic_access_to_transportation" validate:"omitempty"`
	AgreeToReleaseAddressToDriver               NullBool   `tbl:"tbl_subject" json:"demographic_agree_to_release_address_to_driver" validate:"omitempty"`
	AgreeOutsideContact                         NullString `tbl:"tbl_subject" json:"demographic_agree_outside_contact" validate:"omitempty"`
	ProcedureAgreeConsentExperimentalMedication NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_experimental_medication" validate:"omitempty"`
	ProcedureConsentAutopsy                     NullString `tbl:"tbl_subject" json:"demographic_procedure_consent_autopsy" validate:"omitempty"`
	ProcedureConsentAutopsyEyes                 NullString `tbl:"tbl_subject" json:"demographic_procedure_consent_autopsy_eyes" validate:"omitempty"`
	ProcedureConsentAutopsyChord                NullString `tbl:"tbl_subject" json:"demographic_procedure_consent_autopsy_chord" validate:"omitempty"`
	ProcedureAgreeConsentImaging                NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging" validate:"omitempty"`
	ProcedureAgreeConsentImagingCon             NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_con" validate:"omitempty"`
	ProcedureAgreeConsentImagingNote            NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_note" validate:"omitempty"`
	ProcedureAgreeLumbarPuncture                NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture" validate:"omitempty"`
	ProcedureAgreeLumbarPunctureCon             NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture_con" validate:"omitempty"`
	ProcedureAgreeConsentLumbarPunctureNote     NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_lumbar_puncture_note" validate:"omitempty"`
	ProcedureAgreeConsentPetImaging             NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_imaging" validate:"omitempty"`
	ProcedureAgreeConsentPetImagingCon          NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_imaging_con" validate:"omitempty"`
	ProcedureAgreeConsentPetNote                NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_note" validate:"omitempty"`
	ProcedureAgreeConsentSaliva                 NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_saliva" validate:"omitempty"`
	ProcedureAgreeConsentSalivaCon              NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_saliva_con" validate:"omitempty"`
	ProcedureAgreeConsentSalivaNote             NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_saliva_note" validate:"omitempty"`
	ProcedureAgreeConsentStool                  NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_stool" validate:"omitempty"`
	ProcedureAgreeConsentSkinPunch              NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_skin_punch" validate:"omitempty"`
	ProcedureAgreeConsentTcdPwv                 NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_tcd_pwv" validate:"omitempty"`
	ConsentComment                              NullString `tbl:"tbl_subject" json:"demographic_consent_comment" validate:"omitempty"`
	DOD                                         NullDate   `tbl:"tbl_subject" json:"dod" validate:"omitempty"`
	TimeDied                                    NullString `tbl:"tbl_subject" json:"time_died" validate:"omitempty"`
	CauseOfDeath                                NullString `tbl:"tbl_subject" json:"cause_of_death" validate:"omitempty"`
	WhereDied                                   NullString `tbl:"tbl_subject" json:"where_died" validate:"omitempty"`
	Autopsy                                     NullString `tbl:"tbl_subject" json:"autopsy" validate:"omitempty"`
	AutopsyLetterDateSent                       NullDate   `tbl:"tbl_subject" json:"autopsy_letter_date_sent" validate:"omitempty"`
	SympathyLetterDateSent                      NullDate   `tbl:"tbl_subject" json:"sympathy_letter_date_sent" validate:"omitempty"`
	ProcedureAgreeBodyDonation                  NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_body_donation" validate:"omitempty"`
	PathKey                                     NullString `tbl:"tbl_subject" json:"path_key" validate:"omitempty"`
	NonADCAutopsy                               NullBool   `tbl:"tbl_subject" json:"non_adc_autopsy" validate:"omitempty"`
	DeathAutopsyNotes                           NullString `tbl:"tbl_subject" json:"death_autopsy_notes" validate:"omitempty"`
	DemographicLastAgreementUpdateDate          NullDate   `tbl:"tbl_subject" json:"demographic_last_agreement_update_date" validate:"omitempty"`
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
