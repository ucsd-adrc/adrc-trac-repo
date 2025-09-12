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
	UdsRedcapID                                 NullInt64  `tbl:"tbl_subject" json:"uds_redcapid" validate:"omitempty"`
	ProtocolID                                  int64      `tbl:"tbl_subject_referred" json:"protocol_id" validate:"omitempty"`
	Status                                      NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo" validate:"omitempty"`
	EnrollmentDate                              NullDate   `tbl:"tbl_subject_referred" json:"enrollment_date" validate:"isdefault"`
	StatusDate                                  NullDate   `tbl:"tbl_subject_referred" json:"subject_referred_status_date" validate:"omitempty"`
	StudyPartner                                NullString `tbl:"tbl_subject" json:"demographic_study_partner" validate:"omitempty"`
	Informant                                   NullInt64  `tbl:"tbl_subject" json:"informant" validate:"omitempty"`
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
	ProcedureConsentAutopsySkin                 NullString `tbl:"tbl_subject" json:"demographic_procedure_consent_autopsy_skin" validate:"omitempty"`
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
	SympathyCardSent                            NullDate   `tbl:"tbl_subject" json:"sympathy_card_sent" validate:"omitempty"`
	DeathAutopsyNotes                           NullString `tbl:"tbl_subject" json:"death_autopsy_notes" validate:"omitempty"`
	DemographicLastAgreementUpdateDate          NullDate   `tbl:"tbl_subject" json:"demographic_last_agreement_update_date" validate:"omitempty"`
	// ConsentRegistryOnFile NullString `json:"consent_registry_on_file"`
	// MortuaryPlans         NullString `json:"mortuary_plans"`
}
type MriScreeningForm struct {
	SubjectID           int64      `json:"id" validate:"required"`
	Pacemaker           NullString `json:"mri_contraindicat_pacemaker"`
	PacemakerYes        NullString `json:"mri_contraindicat_pacemaker_note"`
	MetalHead           NullString `json:"mri_contraindicat_metalhead"`
	MetalHeadYes        NullString `json:"mri_contraindicat_metalhead_note"`
	MetalEyes           NullString `json:"mri_contraindicat_metaleyes"`
	MetalImplants       NullString `json:"mri_contraindicat_metaldevice"`
	MetalImplantsYes    NullString `json:"mri_contraindicat_metaldevice_note"`
	MetalDental         NullString `json:"mri_metal_dental"`
	BoneSurg            NullString `json:"mri_bone_joint_surg"`
	WeightReq           NullString `json:"mri_weight_req"`
	Pregnant            NullString `json:"mri_pregnant"`
	Claustrophobia      NullString `json:"mri_claustrophobia"`
	ProbLaying          NullString `json:"mri_med_prob_laying"`
	ProbLayingYes       NullString `json:"mri_yes_laying_pain"`
	Iud                 NullString `json:"mri_iud"`
	SurgVessels         NullString `json:"mri_surgey_vessels"`
	SurgVesselsYes      NullString `json:"mri_yes_surgery_vessels"`
	MetalBody           NullString `json:"mri_metal_body"`
	MetalBodyYes        NullString `json:"mri_yes_metal_body"`
	Pierce              NullString `json:"mri_unremove_pierce"`
	PierceYes           NullString `json:"mri_yes_unremove_pierce"`
	CSFShunt            NullString `json:"mri_cerebrospinal_shunt"`
	Tattoo              NullString `json:"mri_tattoo_dyes"`
	TattooYes           NullString `json:"mri_yes_tats_dyes"`
	PrevSurg            NullString `json:"mri_prev_surgery"`
	SurgDate            NullString `json:"mri_surgery_date"`
	SurgDetails         NullString `json:"mri_surgery_details"`
	MedconMri           NullString `json:"mri_medcon_mri"`
	MedconMriYes        NullString `json:"mri_yes_medcon_mri"`
	AsthmaAllergy       NullString `json:"mri_asthma_allergies"`
	AsthmaAllergyYes    NullString `json:"mri_yes_asthma_allergies"`
	TransdermalPatch    NullString `json:"mri_transdermal_patch"`
	TransdermalPatchYes NullString `json:"mri_yes_trans_patch"`
	HearAidsDentures    NullString `json:"mri_hear_aids_dentures"`
	MriNotes            NullString `json:"mri_notes"`
	MriLastUpdated      NullDate   `json:"mri_last_updated" validate:"omitempty"`
	MriCon              NullString `json:"demographic_procedure_agree_consent_imaging_con"`
	MriConsentNote      NullString `json:"demographic_procedure_agree_consent_imaging_note"`
}

type LpScreeningForm struct {
	SubjectID       int64      `json:"id" validate:"required"`
	HeadInjuries    NullString `json:"lp_head_injuries"`
	MedInfrClot     NullString `json:"lp_med_conflcit_clot"`
	DisInfrClot     NullString `json:"lp_disease_conflcit_clot"`
	NeuroProblems   NullString `json:"lp_neurological_problems"`
	AllergyLla      NullString `json:"lp_allergy_lla"`
	LpNotes         NullString `json:"lp_notes"`
	SpinalInjury    NullString `json:"lp_spinal_injury"`
	SpinalInjuryYes NullString `json:"lp_spinal_injury_note"`
	SpinalFusion    NullString `json:"lp_spinal_fusion"`
	SpinalFusionYes NullString `json:"lp_spinal_fusion_note"`
	SpinalStenosis  NullString `json:"lp_spinal_stenosis"`
	Scoliosis       NullString `json:"lp_scoliosis"`
	LpLastUpdated   NullDate   `json:"lp_last_updated" validate:"omitempty"`
	BMI             NullString `json:"lp_bmi"`
	LpCon           NullString `json:"demographic_procedure_agree_lumbar_puncture_con"`
	LpConsentNote   NullString `json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
}

type PetScreeningForm struct {
	SubjectID      int64      `json:"id" validate:"required"`
	HistRad        NullString `json:"pet_hist_rad_therapy"`
	RecentPetScan  NullString `json:"pet_recent_pet_scan"`
	LastPet        NullString `json:"pet_date_last_pet"`
	PetNotes       NullString `json:"pet_notes"`
	PetLastUpdated NullDate   `json:"pet_last_updated" validate:"omitempty"`
	PetCon         NullString `json:"demographic_procedure_agree_consent_pet_imaging_con"`
	PetConsentNote NullString `json:"demographic_procedure_agree_consent_pet_note"`
}

type SubjectRegistryAccessor interface {
	ReadBySubjectID(subject_id int64) ([]SubjectRegistry, error)
	ReadMriFormByID(id int64) (MriScreeningForm, error)
	ReadLpFormByID(id int64) (LpScreeningForm, error)
	ReadPetFormByID(id int64) (PetScreeningForm, error)

	Update(id int64, subjectRegistry SubjectRegistry, fields []string) (SubjectRegistry, error)
	UpdateMriForm(id int64, mriForm MriScreeningForm, fields []string) (MriScreeningForm, error)
	UpdateLpForm(id int64, lpForm LpScreeningForm, fields []string) (LpScreeningForm, error)
	UpdatePetForm(id int64, petForm PetScreeningForm, fields []string) (PetScreeningForm, error)
	Create(subjectRegistry SubjectRegistry) (int64, error)
	DeleteByID(id int64) error
}

func GetSubjectRegistryRenderer(subjectRegistry []SubjectRegistry) render.Renderer {
	return &getRenderer[SubjectRegistry]{
		Data:           subjectRegistry,
		HTTPStatusCode: 200,
	}
}

func GetMriFormRenderer(mriForm []MriScreeningForm) render.Renderer {
	return &getRenderer[MriScreeningForm]{
		Data:           mriForm,
		HTTPStatusCode: 200,
	}
}

func GetLpFormRenderer(lpForm []LpScreeningForm) render.Renderer {
	return &getRenderer[LpScreeningForm]{
		Data:           lpForm,
		HTTPStatusCode: 200,
	}
}

func GetPetFormRenderer(petForm []PetScreeningForm) render.Renderer {
	return &getRenderer[PetScreeningForm]{
		Data:           petForm,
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

func PatchMriFormRenderer(mriForm MriScreeningForm) render.Renderer {
	return &patchRenderer[MriScreeningForm]{
		Data:           mriForm,
		HTTPStatusCode: 200,
	}
}

func PatchLpFormRenderer(lpForm LpScreeningForm) render.Renderer {
	return &patchRenderer[LpScreeningForm]{
		Data:           lpForm,
		HTTPStatusCode: 200,
	}
}

func PatchPetFormRenderer(petForm PetScreeningForm) render.Renderer {
	return &patchRenderer[PetScreeningForm]{
		Data:           petForm,
		HTTPStatusCode: 200,
	}
}
