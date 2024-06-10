package domain

import (
	"github.com/go-chi/render"
)

type ProtocolInfo struct {
	ID                         int       `json:"id" validate:"isdefault"`
	Description                string    `json:"description"`
	PrimaryContactID           NullInt64 `json:"primary_contact_staff_id" validate:"omitempty"`
	PrimaryInvestigatorID      NullInt64 `json:"primary_investigator_id" validate:"omitempty"`
	SecondaryInvestigatorID    NullInt64 `json:"secondary_investigator_id" validate:"omitempty"`
	FundingSourceCombo         string    `json:"funding_source_combo" validate:"omitempty"`
	FundingStartDate           NullDate  `json:"funding_start_date" validate:"omitempty"`
	FundingEndDate             NullDate  `json:"funding_end_date" validate:"omitempty"`
	GrantKey                   string    `json:"grant_key"`
	UcsdIRBKey                 string    `json:"ucsd_IRB_key"`
	UcsdIRBInitialApprovalDate NullDate  `json:"ucsd_IRB_initial_approval_date" validate:"omitempty"`
	UcsdIRBCurrentApprovalDate NullDate  `json:"ucsd_IRB_current_approval_date" validate:"omitempty"`
	UcsdIRBExpireDate          NullDate  `json:"ucsd_IRB_expire_date" validate:"omitempty"`
	StartDate                  NullDate  `json:"start_date" validate:"omitempty"`
	EndDate                    NullDate  `json:"end_date" validate:"omitempty"`
	EnrollmentStartDate        NullDate  `json:"enrollment_start_date" validate:"omitempty"`
	EnrollmentEndDate          NullDate  `json:"enrollment_end_date" validate:"omitempty"`
	AssignedSubjectsCount      int       `json:"assigned_subjects_count"`
	AdrcEnrollIsNecessary      NullBool  `json:"adrc_enroll_is_necessary"`
	SubjectDxNormal            NullBool  `json:"subject_dx_normal"`
	SubjectDxMci               NullBool  `json:"subject_dx_mci"`
	SubjectDxAd                NullBool  `json:"subject_dx_ad"`
	SubjectDxDlb               NullBool  `json:"subject_dx_dlb"`
	SubjectDxPdd               NullBool  `json:"subject_dx_pdd"`
	SubjectDxFtd               NullBool  `json:"subject_dx_ftd"`
	SubjectDxPdmci             NullBool  `json:"subject_dx_pdmci"`
	SubjectDxPsp               NullBool  `json:"subject_dx_psp"`
	SubjectDxCbd               NullBool  `json:"subject_dx_cbd"`
	SubjectAgeMin              int       `json:"subject_age_min"`
	SubjectAgeMax              int       `json:"subject_age_max"`
	SubjectMocaMin             int       `json:"subject_moca_min"`
	SubjectMocaMax             int       `json:"subject_moca_max"`
	SubjectMmseMin             int       `json:"subject_mmse_min"`
	SubjectMmseMax             int       `json:"subject_mmse_max"`
	SubjectLanguageCombo       string    `json:"combo_subject_language"`
	ScannerTypeCombo           string    `json:"scanner_type_combo" validate:"omitempty"`
	ScannerLocation            string    `json:"scanner_location"`
	RequireBloodWork           NullBool  `json:"require_blood_work"`
	RequireMri                 NullBool  `json:"require_mri"`
	RequireNeuropsychTesting   NullBool  `json:"require_neuropsych_testing"`
	RequireLumbarPuncture      NullBool  `json:"require_lumbar_puncture"`
	RequirePetTau              NullBool  `json:"require_pet_tau"`
	TauPetTracers              string  	 `json:"tau_pet_tracers"`
	RequirePetAmyloid          NullBool  `json:"require_pet_amyloid"`
	AmyloidPetTracers          string  	 `json:"amyloid_pet_tracers"`
	RequireSkinBiopsy          NullBool  `json:"require_skin_biopsy"`
	RequireBrainAutopsy        NullBool  `json:"require_brain_autopsy"`
	RequireOther               NullBool  `json:"require_other"`
	RequireOtherNote           string    `json:"require_other_note"`
	RequirePwv                 NullBool  `json:"require_pwv"`
}

type ProtocolInfoAccessor interface {
	Create(ProtocolInfo) (int, error)
	ReadByID(id int) (ProtocolInfo, error)
	Update(int, ProtocolInfo, []string) (ProtocolInfo, error)
	DeleteByID(id int) error
}

func GetProtocolInfoRenderer(protocol []ProtocolInfo) render.Renderer {
	return &getRenderer[ProtocolInfo]{
		Data:           protocol,
		HTTPStatusCode: 200,
	}
}

func PostProtocolInfoRenderer(id int) render.Renderer {
	return &postRenderer{
		ID:             int64(id),
		HTTPStatusCode: 201,
	}
}

func PatchProtocolInfoRenderer(protocol ProtocolInfo) render.Renderer {
	return &patchRenderer[ProtocolInfo]{
		HTTPStatusCode: 200,
		Data:           protocol,
	}
}

func DeleteProtocolInfoRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
