package domain

import (
	"github.com/go-chi/render"
)

type QrySubjectRequiredLabRecords struct {
	SubjectID   int64      `json:"subject_id" validate:"required"`
	ProtocolID  NullInt64  `json:"protocol_id"`
	StatusCombo NullString `json:"subject_referred_status_combo" validate:"omitempty"`
	RequireMri  Bool       `json:"require_mri"`
	RequireAmy  Bool       `json:"require_pet_amyloid"`
	RequireTau  Bool       `json:"require_pet_tau"`
	RequirePwv  Bool       `json:"require_pwv"`
	RequireLp   Bool       `json:"require_lumbar_puncture"`
}

type QrySubjectReferredLabCounts struct {
	SubjectID   int64      `json:"subject_id" validate:"required"`
	ProtocolID  NullInt64  `json:"protocol_id"`
	StatusCombo NullString `json:"subject_referred_status_combo" validate:"omitempty"`
	MriCount    int64      `json:"mri_count"`
	AmyCount    int64      `json:"amy_count"`
	TauCount    int64      `json:"tau_count"`
	PwvCount    int64      `json:"pwv_count"`
	LpCount     int64      `json:"lp_count"`
}

type QrySchedulingBeata struct {
	VisitStatus                   string    `json:"visit_status"`
	Telephone                     NullInt64 `json:"telephone"`
	StatDesc                      string    `json:"stat_desc"`
	AdrcID                        NullInt64 `json:"adrcid"`
	Informant                     NullInt64 `json:"informant"`
	LastName                      string    `json:"last_name"`
	FirstName                     string    `json:"first_name"`
	MmaxOfYrInStudy               NullInt64 `json:"mmax_of_yr_in_study"`
	ExamDate                      NullDate  `json:"exam_date"`
	Nurse                         string    `json:"nurse"`
	Md                            string    `json:"md"`
	NeuroDate                     NullDate  `json:"neuro_date"`
	Psychometrist                 string    `json:"psychometrist"`
	PsychDate                     NullDate  `json:"psych_date"`
	Notes                         string    `json:"notes"`
	Hispanic                      string    `json:"hispanic"`
	Language1                     string    `json:"demographic_language_1"`
	Language2                     string    `json:"demographic_language_2"`
	LanguageTesting               string    `json:"demographic_language_testing"`
	LstDrs                        NullInt64 `json:"lst_drs"`
	LstDrsDat                     NullDate  `json:"lst_drs_dat"`
	LstDx                         string    `json:"last_dx"`
	LstDxDat                      NullDate  `json:"lst_dx_dat"`
	ProcedureAgreeLumbarPuncture  string    `json:"demographic_procedure_agree_lumbar_puncture_signed"`
	ProcedureAgreeConsentImaging  string    `json:"demographic_procedure_agree_consent_imaging_signed"`
	Age                           NullInt64 `json:"age"`
	NcradBlood                    string    `json:"ncrad_blood"`
	AgreeToReleaseAddressToDriver Bool      `json:"demographic_agree_to_release_address_to_driver"`
}

type QryBeataAlgorithm struct {
	AdrcID                        NullInt64 `json:"adrcid"`
	LastName                      string    `json:"last_name"`
	FirstName                     string    `json:"first_name"`
	YrInStudy                     NullInt64 `json:"yr_in_study"`
	NurseFirstName                string    `json:"nurse_first_name"`
	Exam                          NullDate  `json:"exam"`
	MD                            string    `json:"md"`
	Neuro                         NullDate  `json:"neuro"`
	Psychometrist                 string    `json:"psychometrist"`
	PsychDate                     NullDate  `json:"psych_date"`
	SubjectStatusDescription      string    `json:"subject_status_description"`
	ReferralSourceCombo           string    `json:"referral_source_combo"`
	FacilitatingProgramCombo      string    `json:"facilitating_program_combo"`
	ClinicalImpression            string    `json:"clinical_impression"`
	LastDx                        string    `json:"last_dx"`
	SubjectID                     int64     `json:"subject_id"`
	Expr1                         float64   `json:"expr1"`
	Hispanic                      string    `json:"hispanic"`
	InitialContactDate            NullDate  `json:"initial_contact_date"`
	EnrollmentDate                NullDate  `json:"enrollment_date"`
	AgreeToReleaseAddressToDriver Bool      `json:"demographic_agree_to_release_address_to_driver"`
	VisitTransportationProvided   NullBool  `json:"visit_transportation_provided"`
}

type QueryAccessor[T any] interface {
	ReadByID(*[]T, int64) error
	ReadAll(*[]T) error
}

func GetQueryRenderer[T any](data []T) render.Renderer {
	return &getRangeRenderer[T]{
		Data:           data,
		HTTPStatusCode: 200,
	}
}
