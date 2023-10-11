package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Protocol struct {
	ID                       		int       `json:"id" validate:"isdefault"`
	CreateDate              	    time.Time `json:"create_date" validate:"omitempty"`
	CreateBy                 		string    `json:"create_by" validate:"required"`
	StatusID                 		int       `json:"status_id"`
	StartDate                		NullDate  `json:"start_date" validate:"omitempty"`
	EndDate                  		NullDate  `json:"end_date" validate:"omitempty"`
	Title                    		string    `json:"title"`
	Abbreviation             		string    `json:"abbreviation"`
	Description              		string    `json:"description"`
	PrimaryInvestigatorID    		int       `json:"primary_investigator_id"`
	SecondaryInvestigatorId  		int       `json:"secondary_investigator_id"`
	FundingSrcId             		int       `json:"funding_src_id"`
	FundingStartDate         		NullDate  `json:"funding_start_date" validate:"omitempty"`
	FundingEndDate           		NullDate  `json:"funding_end_date" validate:"omitempty"`
	GrantKey                 		string    `json:"grant_key"`
	UcsdIRBKey               		string    `json:"ucsd_IRB_key"`
	UcsdIRBInitialApprovalDate      NullDate  `json:"ucsd_IRB_initial_approval_date" validate:"omitempty"`
	UcsdIRBCurrentApprovalDate      NullDate  `json:"ucsd_IRB_current_approval_date" validate:"omitempty"`
	UcsdIRBExpireDate        		NullDate  `json:"ucsd_IRB_expire_date" validate:"omitempty"`
	EnrollmentStartDate      		NullDate  `json:"enrollment_start_date" validate:"omitempty"`
	EnrollmentEndDate        		NullDate  `json:"enrollment_end_date" validate:"omitempty"`
	AssignedSubjectsCount    		int       `json:"assigned_subjects_count"`
	AdrcEnrollIsNecessary    		Bool      `json:"adrc_enroll_is_necessary"`
	SubjectDxNormal          		Bool      `json:"subject_dx_normal"`
	SubjectDxMci             		Bool      `json:"subject_dx_mci"`
	SubjectDxAd              		Bool      `json:"subject_dx_ad"`
	SubjectDxDlb             		Bool      `json:"subject_dx_dlb"`
	SubjectDxPdd             		Bool      `json:"subject_dx_pdd"`
	SubjectDxFtd             		Bool      `json:"subject_dx_ftd"`
	SubjectDxPdmci           		Bool      `json:"subject_dx_pdmci"`
	SubjectDxPsp             		Bool      `json:"subject_dx_psp"`
	SubjectDxCbd             		Bool      `json:"subject_dx_cbd"`
	SubjectAgeMin            		int       `json:"subject_age_min"`
	SubjectAgeMax            		int       `json:"subject_age_max"`
	SubjectMocaMin           		int       `json:"subject_moca_min"`
	SubjectMocaMax           		int       `json:"subject_moca_max"`
	SubjectMmseMin           		int       `json:"subject_mmse_min"`
	SubjectMmseMax           		int       `json:"subject_mmse_max"`
	SubjectLangEnglish      	 	Bool      `json:"subject_lang_english"`
	SubjectLangSpanish       		Bool      `json:"subject_lang_spanish"`
	SubjectLangBilingual     		Bool      `json:"subject_lang_bilingual"`
	ScannerTypeId            		int       `json:"scanner_type_id"`
	ScannerLocation          		string    `json:"scanner_location"`
	RequireBloodWork         		Bool      `json:"require_blood_work"`
	RequireMri               		Bool      `json:"require_mri"`
	RequireNeuropsychTesting 		Bool      `json:"require_neuropsych_testing"`
	RequireLumbarPuncture    		Bool      `json:"require_lumbar_puncture"`
	RequirePetTau            		Bool      `json:"require_pet_tau"`
	RequirePetAmyloid        		Bool      `json:"require_pet_amyloid"`
	RequireSkinBiopsy        		Bool      `json:"require_skin_biopsy"`
	RequireBrainAutopsy      		Bool      `json:"require_brain_autopsy"`
	RequireOther             		Bool      `json:"require_other"`
	RequireOtherNote         		string    `json:"require_other_note"`
}

type ProtocolAccessor interface {
	Create(Protocol) (int, error)
	ReadByID(id int) (Protocol, error)
	ReadRange(int, int) ([]Protocol, int, error)
	ReadAll() ([]Protocol, error)
	Update(int, Protocol, []string) (Protocol, error)
	Delete(id int) error
}

func GetProtocolRenderer(protocol []Protocol) render.Renderer {
	return &getRenderer[Protocol]{
		Data:           protocol,
		HTTPStatusCode: 200,
	}
}

func GetProtocolRangeRenderer(protocols []Protocol, total int, offset int) render.Renderer {
	return &getRangeRenderer[Protocol]{
		Data:           protocols,
		Offset:         int64(offset),
		Total:          int64(total),
		HTTPStatusCode: 200,
	}
}

func PostProtocolRenderer(id int) render.Renderer {
	return &postRenderer{
		ID:             int64(id),
		HTTPStatusCode: 201,
	}
}

func PatchProtocolRenderer(protocol Protocol) render.Renderer {
	return &patchRenderer[Protocol]{
		HTTPStatusCode: 200,
		Data:           protocol,
	}
}

func DeleteProtocolRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
