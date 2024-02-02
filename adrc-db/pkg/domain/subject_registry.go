package domain

import (
	"github.com/go-chi/render"
)

type SubjectRegistry struct {
	ID                                          int64      `tbl:"tbl_subject" json:"id" validate:"isdefault"`
	FirstName                                   string     `tbl:"tbl_subject" json:"first_name" validate:"required"`
	MiddleName                                  string     `tbl:"tbl_subject" json:"middle_name"`
	LastName                                    string     `tbl:"tbl_subject" json:"last_name" validate:"required"`
	NACCID                                      NullString `tbl:"tbl_subject" json:"naccid"`
	GUID                                        NullString `tbl:"tbl_subject" json:"guid"`
	UCSDMRN                                     NullString `tbl:"tbl_subject" json:"ucsd_mrn"`
	VIP                                         NullString `tbl:"tbl_subject" json:"demographic_vip"`
	StatusOfRegistry                            NullString `tbl:"tbl_subject" json:"status_of_registry_protocol"`
	EnrollmentDate                              NullDate   `tbl:"tbl_subject" json:"enrollment_date"`
	StatusDate                                  NullDate   `tbl:"tbl_subject" json:"status_date"`
	StudyPartner                                NullString `tbl:"tbl_subject" json:"demographic_study_partner"`
	StudyPartnerRegistryID                      NullInt64  `tbl:"tbl_subject" json:"demographic_study_partner_registry_id" validate:"omitempty"`
	ConsentCaregiver                            NullString `tbl:"tbl_subject" json:"demographic_consent_caregiver"`
	AgreeConsentSurrogateSigned                 NullString `tbl:"tbl_subject" json:"demographic_agree_consent_surrogate_signed"`
	SurrogateDate                               NullString `tbl:"tbl_subject" json:"surrogate_date"`
	ConsentHomebound                            bool       `tbl:"tbl_subject" json:"consents_homebound"`
	AccessToTransportation                      bool       `tbl:"tbl_subject" json:"demographic_access_to_transportation"`
	AgreeToReleaseAddressToDriver               bool       `tbl:"tbl_subject" json:"demographic_agree_to_release_address_to_driver"`
	AgreeOutsideContact                         NullString `tbl:"tbl_subject" json:"demographic_agree_outside_contact"`
	ProcedureAgreeConsentExperimentalMedication NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_experimental_medication"`
	ProcedureConsentAutopsy                     NullString `tbl:"tbl_subject" json:"demographic_procedure_consent_autopsy"`
	ProcedureConsentAutopsyEyes                 NullString `tbl:"tbl_subject" json:"demographic_procedure_consent_autopsy_eyes"`
	ProcedureConsentAutopsyChord                NullString `tbl:"tbl_subject" json:"demographic_procedure_consent_autopsy_chord"`
	ProcedureAgreeConsentImaging                NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging"`
	ProcedureAgreeConsentImagingCon             NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_con"`
	ProcedureAgreeConsentImagingNote            NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_imaging_note"`
	ProcedureAgreeLumbarPuncture                NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture"`
	ProcedureAgreeLumbarPunctureCon             NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_lumbar_puncture_con"`
	ProcedureAgreeConsentLumbarPunctureNote     NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	ProcedureAgreeConsentAmyloidImaging         NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_amyloid_imaging"`
	ProcedureAgreeConsentAmyloidImagingCon      NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_amyloid_imaging_con"`
	ProcedureAgreeConsentPetNote                NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_pet_note"`
	ProcedureAgreeConsentSaliva                 NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_saliva"`
	ProcedureAgreeConsentSalivaCon              NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_saliva_con"`
	ProcedureAgreeConsentSalivaNote             NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_saliva_note"`
	ProcedureAgreeConsentStool                  NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_stool"`
	ProcedureAgreeConsentSkinPunch              NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_skin_punch"`
	ProcedureAgreeConsentTcdPwv                 NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_consent_tcd_pwv"`
	ConsentComment                              NullString `tbl:"tbl_subject" json:"demographic_consent_comment"`
	DOD                                         NullDate   `tbl:"tbl_subject" json:"dod"`
	TimeDied                                    NullString `tbl:"tbl_subject" json:"time_died"`
	CauseOfDeath                                NullString `tbl:"tbl_subject" json:"cause_of_death"`
	WhereDied                                   NullString `tbl:"tbl_subject" json:"where_died"`
	Autopsy                                     NullString `tbl:"tbl_subject" json:"autopsy"`
	AutopsyLetterDateSent                       NullDate   `tbl:"tbl_subject" json:"autopsy_letter_date_sent"`
	SympathyLetterDateSent                      NullDate   `tbl:"tbl_subject" json:"sympathy_letter_date_sent"`
	ProcedureAgreeBodyDonation                  NullString `tbl:"tbl_subject" json:"demographic_procedure_agree_body_donation"`
	PathID                                      NullString `tbl:"tbl_subject" json:"path_id"`
	NonADCAutopsy                               bool       `tbl:"tbl_subject" json:"non_adc_autopsy"`
	DeathAutopsyNotes                           NullString `tbl:"tbl_subject" json:"death_autopsy_notes"`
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
