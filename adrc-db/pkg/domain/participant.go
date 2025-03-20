package domain

import (
	"github.com/go-chi/render"
)

type Participant struct {
	ID                                                       int64       `json:"id" validate:"isdefault"`
	FirstName                                                string      `json:"first_name" validate:"required"`
	MiddleName                                               NullString  `json:"middle_name"`
	LastName                                                 string      `json:"last_name" validate:"required"`
	DateOfBirth                                              NullDate    `json:"dob" validate:"omitempty"`
	DateOfDeath                                              NullDate    `json:"dod" validate:"omitempty"`
	Age                                                      NullInt64   `json:"age"`
	YrInStudyLast                                            NullInt64   `json:"yr_in_study"`
	EducationLevel                                           NullString  `json:"education_level"`
	Hispanic                                                 NullString  `json:"hispanic"`
	CountryOfOrigin                                          NullString  `json:"demographic_country_origin"`
	LanguageTesting                                          NullString  `json:"demographic_language_testing"`
	ReferralSourceCombo                                      NullString  `json:"referral_source_combo"`
	ReferralIsNonProfCombo                                   NullString  `json:"referral_is_nonprof_combo"`
	InitialContactDate                                       NullDate    `json:"initial_contact_date"`
	FacilitatingProgramCombo                                 NullString  `json:"facilitating_program_combo"`
	ReferringClinicianName                                   NullString  `json:"referring_clinician_name"`
	ReferralComments                                         NullString  `json:"referral_comments"`
	ContactType                                              NullString  `json:"contact_type"`
	AgreeContact                                             NullString  `json:"p_agree_contact"`
	PrimaryEmail                                             NullString  `json:"p_email_primary"`
	SecondaryEmail                                           NullString  `json:"p_email_secondary"`
	PhonePrimary                                             NullString  `json:"p_phone_primary"`
	PhonePrimaryMobile                                       NullBool    `json:"p_phone_primary_mobile"`
	PhoneAlt                                                 NullString  `json:"p_phone_alt"`
	PhoneAltMobile                                           NullBool    `json:"p_phone_alt_mobile"`
	InformantAgreeContact                                    NullString  `json:"i_agree_contact"`
	InformantPrimaryEmail                                    NullString  `json:"i_email_primary"`
	InformantSecondaryEmail                                  NullString  `json:"i_email_secondary"`
	InformantPhonePrimary                                    NullString  `json:"i_phone_primary"`
	InformantPhonePrimaryMobile                              NullBool    `json:"i_phone_primary_mobile"`
	InformantPhoneAlt                                        NullString  `json:"i_phone_alt"`
	InformantPhoneAltMobile                                  NullBool    `json:"i_phone_alt_mobile"`
	MsStroke                                                 NullString  `json:"ms_stroke"`
	MsStrokeMemo                                             NullString  `json:"ms_stroke_memo"`
	MsCancer                                                 NullString  `json:"ms_cancer"`
	MsCancerMemo                                             NullString  `json:"ms_cancer_memo"`
	MsDiabetesInsulinDep                                     NullString  `json:"ms_diabetes_insulindep"`
	MsHeadTraumaWithLoss                                     NullString  `json:"ms_headtraum_wloss"`
	MsTraumaComment                                          NullString  `json:"ms_trauma_comment"`
	MsPsychiatricDx                                          NullString  `json:"ms_psychiatric_dx"`
	MsPsychiatricDxMemo                                      NullString  `json:"ms_psychiatric_dx_memo"`
	MsDementiaDx                                             NullString  `json:"ms_dementia_dx"`
	MsDementiaDxMemo                                         NullString  `json:"ms_dementia_dx_memo"`
	MsMciDx                                                  NullString  `json:"ms_mci_dx"`
	MsMciDxMemo                                              NullString  `json:"ms_mci_dx_memo"`
	AdDiseaseModifying                                       NullString  `json:"ad_disease_modifying"`
	AdDiseaseModifyingMemo                                   NullString  `json:"ad_disease_modifying_memo"`
	AdSymptomatic                                            NullString  `json:"ad_symptomatic"`
	AdSymptomaticMemo                                        NullString  `json:"ad_symptomatic_memo"`
	MsFamilyHistoryAd                                        NullString  `json:"ms_famhxad"`
	AdhxComment                                              NullString  `json:"adhx_comment"`
	AdrcLongId                                               NullInt64   `json:"adrc_long_id"`
	Initials                                                 string      `json:"initials" validate:"isdefault"`
	Demographic_procedure_agree_consent_autopsy_signed       NullString  `json:"demographic_procedure_agree_consent_autopsy_signed"`
	Demographic_procedure_agree_consent_imaging              NullString  `json:"demographic_procedure_agree_consent_imaging"`
	Demographic_procedure_agree_consent_imaging_con          NullString  `json:"demographic_procedure_agree_consent_imaging_con"`
	Demographic_procedure_agree_consent_imaging_note         NullString  `json:"demographic_procedure_agree_consent_imaging_note"`
	Demographic_procedure_agree_lumbar_puncture              NullString  `json:"demographic_procedure_agree_lumbar_puncture"`
	Demographic_procedure_agree_lumbar_puncture_con          NullString  `json:"demographic_procedure_agree_lumbar_puncture_con"`
	Demographic_procedure_agree_consent_lumbar_puncture_note NullString  `json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	Demographic_procedure_agree_consent_pet_imaging          NullString  `json:"demographic_procedure_agree_consent_pet_imaging"`
	Demographic_procedure_agree_consent_pet_note             NullString  `json:"demographic_procedure_agree_consent_pet_note"`
	Demographic_procedure_agree_consent_pet_imaging_con      NullString  `json:"demographic_procedure_agree_consent_pet_imaging_con"`
	Drs                                                      NullInt64   `tbl:"tbl_visits" json:"drs"`
	Moca                                                     NullInt64   `tbl:"tbl_visits" json:"moca"`
	Mmse                                                     NullInt64   `tbl:"tbl_visits" json:"mmse"`
	Cdr_glob                                                 NullFloat64 `tbl:"tbl_visits" json:"cdr_glob"`
	Visit_date                                               NullString  `tbl:"tbl_visits" json:"visit_date"`
	Lm_date                                                  NullDate    `tbl:"tbl_visits" json:"lm_date"`
	Lm_immediate_recall                                      NullInt64   `tbl:"tbl_visits" json:"lm_immediate_recall"`
	Lm_delayed_recall                                        NullInt64   `tbl:"tbl_visits" json:"lm_delayed_recall"`
	Cs_date                                                  NullDate    `tbl:"tbl_visits" json:"cs_date"`
	Cs_immediate_recall                                      NullInt64   `tbl:"tbl_visits" json:"cs_immediate_recall"`
	Cs_delayed_recall                                        NullInt64   `tbl:"tbl_visits" json:"cs_delayed_recall"`
	Source_protocol                                          NullInt64   `tbl:"tbl_visits" json:"source_protocol"`
	Subjective_complaint_date                                NullDate    `tbl:"tbl_visits" json:"contact_memory_prob_onset_yr"`
	Subjective_complaint                                     NullString  `tbl:"tbl_visits" json:"contact_memory_prob"`
	Cog_comment                                              NullString  `tbl:"tbl_visits" json:"cog_comment"`
	Moca_mis                                                 NullInt64   `tbl:"tbl_visits" json:"moca_mis"`
	T_moca                                                   NullInt64   `tbl:"tbl_visits" json:"t_moca"`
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
