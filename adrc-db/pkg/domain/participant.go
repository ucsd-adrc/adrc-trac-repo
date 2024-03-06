package domain

import (
	"github.com/go-chi/render"
)

type Participant struct {
	ID                                      int64      `json:"id" validate:"isdefault"`
	RegtryId                                NullInt64  `json:"regtry_id"`
	FirstName                               string     `json:"first_name" validate:"required"`
	MiddleName                              NullString `json:"middle_name"`
	LastName                                string     `json:"last_name" validate:"required"`
	DateOfBirth                             NullDate   `json:"dob" validate:"omitempty"`
	DateOfDeath                             NullDate   `json:"dod" validate:"omitempty"`
	Age                                     NullInt64  `json:"age"`
	EducationLevel                          NullString `json:"education_level"`
	Hispanic                                NullString `json:"hispanic"`
	CountryOfOrigin                         NullString `json:"demographic_country_origin"`
	LanguageTesting                         NullString `json:"demographic_language_testing"`
	ReferralSourceCombo                     NullString `json:"referral_source_combo"`
	ReferralIsNonProfCombo                  NullString `json:"referral_is_nonprof_combo"`
	InitialContactDate                      NullDate   `json:"initial_contact_date"`
	FacilitatingProgramCombo                NullString `json:"facilitating_program_combo"`
	ReferringPhysicianName                  NullString `json:"referring_physician_name"`
	ReferralComments                        NullString `json:"referral_comments"`
	ContactType                             NullString `json:"contact_type"`
	PrimaryEmail                            NullString `json:"email_primary"`
	SecondaryEmail                          NullString `json:"email_secondary"`
	HomePhoneNumber                         NullString `json:"tel_home"`
	WorkPhoneNumber                         NullString `json:"tel_work"`
	MobilePhoneNumber                       NullString `json:"tel_mobile"`
	PreferredPhoneNumber                    NullString `json:"preferred_phone"`
	MsStroke                                NullString `json:"ms_stroke"`
	MsStrokeMemo                            NullString `json:"ms_stroke_memo"`
	MsCancer                                NullString `json:"ms_cancer"`
	MsCancerMemo                            NullString `json:"ms_cancer_memo"`
	MsDiabetesInsulinDep                    NullString `json:"ms_diabetes_insulindep"`
	MsHeadTraumaWithLoss                    NullString `json:"ms_headtraum_wloss"`
	MsTraumaComment                         NullString `json:"ms_trauma_comment"`
	MsPsychiatricDx                         NullString `json:"ms_psychiatric_dx"`
	MsPsychiatricDxMemo                     NullString `json:"ms_psychiatric_dx_memo"`
	MsDementiaDx                            NullString `json:"ms_dementia_dx"`
	MsDementiaDxMemo                        NullString `json:"ms_dementia_dx_memo"`
	MsMciDx                                 NullString `json:"ms_mci_dx"`
	MsMciDxMemo                             NullString `json:"ms_mci_dx_memo"`
	AdDiseaseModifying                      NullString `json:"ad_disease_modifying"`
	AdDiseaseModifyingMemo                  NullString `json:"ad_disease_modifying_memo"`
	AdSymptomatic                           NullString `json:"ad_symptomatic"`
	AdSymptomaticMemo                       NullString `json:"ad_symptomatic_memo"`
	MsFamilyHistoryAd                       NullString `json:"ms_famhxad"`
	AdhxComment                             NullString `json:"adhx_comment"`
	ProcedureAgreeConsentImagingCon         NullString `json:"procedure_agree_consent_imaging_con"`
	ProcedureAgreeConsentImagingNote        NullString `json:"procedure_agree_consent_imaging_note"`
	ProcedureAgreeConsentLumbarPunctureCon  NullString `json:"procedure_agree_consent_lumbar_puncture_con"`
	ProcedureAgreeConsentLumbarPunctureNote NullString `json:"procedure_agree_consent_lumbar_puncture_note"`
	ProcedureAgreeConsentAmyloidImagingCon  NullString `json:"procedure_agree_consent_amyloid_imaging_con"`
	ProcedureAgreeConsentPetNote            NullString `json:"procedure_agree_consent_pet_note"`
}

type ParticipantAccessor interface {
	ReadByID(id int64) (Participant, error)
}

func GetParticipantRenderer(participants []Participant) render.Renderer {
	return &getRenderer[Participant]{
		Data:           participants,
		HTTPStatusCode: 200,
	}
}
