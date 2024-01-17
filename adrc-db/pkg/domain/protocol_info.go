package domain

import (
	"github.com/go-chi/render"
)

type ProtocolInfo struct {
	ID                         int      `json:"id" validate:"isdefault"`
	Description                string   `json:"description"`
	PrimaryInvestigatorID      int      `json:"primary_investigator_id" validate:"omitempty"`
	SecondaryInvestigatorID    int      `json:"secondary_investigator_id" validate:"omitempty"`
	FundingSrcID               int      `json:"funding_src_id" validate:"omitempty"`
	FundingStartDate           NullDate `json:"funding_start_date" validate:"omitempty"`
	FundingEndDate             NullDate `json:"funding_end_date" validate:"omitempty"`
	GrantKey                   string   `json:"grant_key"`
	UcsdIRBKey                 string   `json:"ucsd_IRB_key"`
	UcsdIRBInitialApprovalDate NullDate `json:"ucsd_IRB_initial_approval_date" validate:"omitempty"`
	UcsdIRBCurrentApprovalDate NullDate `json:"ucsd_IRB_current_approval_date" validate:"omitempty"`
	UcsdIRBExpireDate          NullDate `json:"ucsd_IRB_expire_date" validate:"omitempty"`
	EnrollmentStartDate        NullDate `json:"enrollment_start_date" validate:"omitempty"`
	EnrollmentEndDate          NullDate `json:"enrollment_end_date" validate:"omitempty"`
	AssignedSubjectsCount      int      `json:"assigned_subjects_count"`
	AdrcEnrollIsNecessary      Bool     `json:"adrc_enroll_is_necessary"`
	SubjectDxNormal            Bool     `json:"subject_dx_normal"`
	SubjectDxMci               Bool     `json:"subject_dx_mci"`
	SubjectDxAd                Bool     `json:"subject_dx_ad"`
	SubjectDxDlb               Bool     `json:"subject_dx_dlb"`
	SubjectDxPdd               Bool     `json:"subject_dx_pdd"`
	SubjectDxFtd               Bool     `json:"subject_dx_ftd"`
	SubjectDxPdmci             Bool     `json:"subject_dx_pdmci"`
	SubjectDxPsp               Bool     `json:"subject_dx_psp"`
	SubjectDxCbd               Bool     `json:"subject_dx_cbd"`
	SubjectAgeMin              int      `json:"subject_age_min"`
	SubjectAgeMax              int      `json:"subject_age_max"`
	SubjectMocaMin             int      `json:"subject_moca_min"`
	SubjectMocaMax             int      `json:"subject_moca_max"`
	SubjectMmseMin             int      `json:"subject_mmse_min"`
	SubjectMmseMax             int      `json:"subject_mmse_max"`
	SubjectLangEnglish         Bool     `json:"subject_lang_english"`
	SubjectLangSpanish         Bool     `json:"subject_lang_spanish"`
	SubjectLangBilingual       Bool     `json:"subject_lang_bilingual"`
	ScannerTypeID              int      `json:"scanner_type_id" validate:"omitempty"`
	ScannerLocation            string   `json:"scanner_location"`
	RequireBloodWork           Bool     `json:"require_blood_work"`
	RequireMri                 Bool     `json:"require_mri"`
	RequireNeuropsychTesting   Bool     `json:"require_neuropsych_testing"`
	RequireLumbarPuncture      Bool     `json:"require_lumbar_puncture"`
	RequirePetTau              Bool     `json:"require_pet_tau"`
	RequirePetAmyloid          Bool     `json:"require_pet_amyloid"`
	RequireSkinBiopsy          Bool     `json:"require_skin_biopsy"`
	RequireBrainAutopsy        Bool     `json:"require_brain_autopsy"`
	RequireOther               Bool     `json:"require_other"`
	RequireOtherNote           string   `json:"require_other_note"`
}

type ProtocolInfoAccessor interface {
	Create(ProtocolInfo) (int, error)
	ReadByID(id int) (ProtocolInfo, error)
	ReadRange(offset int, limit int) ([]ProtocolInfo, int, error)
	ReadAll() ([]ProtocolInfo, error)
	Update(int, ProtocolInfo, []string) (ProtocolInfo, error)
	DeleteByID(id int) error
}

func GetProtocolInfoRenderer(protocol []ProtocolInfo) render.Renderer {
	return &getRenderer[ProtocolInfo]{
		Data:           protocol,
		HTTPStatusCode: 200,
	}
}

func GetProtocolInfoRangeRenderer(protocols []ProtocolInfo, total int, offset int) render.Renderer {
	return &getRangeRenderer[ProtocolInfo]{
		Data:           protocols,
		Offset:         int64(offset),
		Total:          int64(total),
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
