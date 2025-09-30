package domain

import (
	"github.com/go-chi/render"
)

type DWS struct {
	ID                    int64       `json:"id" validate:"isdefault"`
	AdrcLongId            NullInt64   `json:"adrc_long_id"`
	Initials              string      `json:"initials" validate:"isdefault"`
	DateOfBirth           NullDate    `json:"dob" validate:"omitempty"`
	DOD                   NullDate    `json:"dod" validate:"omitempty"`
	Age                   NullInt64   `json:"age"`
	Gender                NullString  `json:"demographic_gender"`
	EducationYears        NullInt64   `json:"education_level"`
	LanguageOfTesting     NullString  `json:"demographic_language_testing"`
	Veteran               NullString  `json:"veteran"`
	Occupation            NullString  `json:"subject_occupation"`
	AgreeToSurrogate      NullString  `json:"demographic_agree_consent_surrogate_signed"`
	InformantRelationship NullString  `json:"relationship_with_subject"`
	YrInStudyLast         NullInt64   `json:"yr_in_study"`
	ExamDate              NullDate    `json:"exam_date"`
	LastPsychDate         NullDate    `json:"last_psych_date"`
	LastDiagnosis         NullString  `json:"last_diagnosis"`
	Status                NullString  `json:"status"`
	StatusDescription     NullString  `json:"status_description"`
	Coordinator           NullString  `json:"coordinator"`
	RecruitmentReferral   NullString  `json:"recruitment_referral"`
	Stroke                NullString  `json:"ms_stroke"`
	StrokeMemo            NullString  `json:"ms_stroke_memo"`
	Cancer                NullString  `json:"ms_cancer"`
	CancerMemo            NullString  `json:"ms_cancer_memo"`
	DiabetesInsulinDep    NullString  `json:"ms_diabetes_insulindep"`
	HeadInjury            NullString  `json:"ms_headtraum_wloss"`
	HeadInjuryMemo        NullString  `json:"ms_trauma_comment"`
	PsychDx               NullString  `json:"ms_psychiatric_dx"`
	PsychDxMemo           NullString  `json:"ms_psychiatric_dx_memo"`
	DementiaDx            NullString  `json:"ms_dementia_dx"`
	DementiaDxMemo        NullString  `json:"ms_dementia_dx_memo"`
	MCIDx                 NullString  `json:"ms_mci_dx"`
	MCIDxMemo             NullString  `json:"ms_mci_dx_memo"`
	DiseaseModifying      NullString  `json:"ad_disease_modifying"`
	DiseaseModifyingMemo  NullString  `json:"ad_disease_modifying_memo"`
	Symptomatic           NullString  `json:"ad_symptomatic"`
	SymptomaticMemo       NullString  `json:"ad_symptomatic_memo"`
	FamHxAd               NullString  `json:"ms_famhxad"`
	FamHxAdMemo           NullString  `json:"adhx_comment"`
	AgreeToMRI            NullString  `json:"agree_to_mri"`
	LastMRI               NullDate    `json:"last_mri"`
	ContraMRI             NullString  `json:"contra_mri"`
	AgreeToLP             NullString  `json:"agree_to_lp"`
	LastLP                NullDate    `json:"last_lp"`
	ContraLP              NullString  `json:"contra_lp"`
	AgreeToPET            NullString  `json:"agree_to_pet"`
	LastPETAmy            NullDate    `json:"last_pet_amy"`
	LastPETTau            NullDate    `json:"last_pet_tau"`
	AgreeToSkin           NullString  `json:"agree_to_skin"`
	LastSkin              NullDate    `json:"last_skin"`
	ContraPET             NullString  `json:"contra_pet"`
	AgreeAutopsy          NullString  `json:"consent_autopsy"`
	AgreeAutopsyDate      NullDate    `json:"consent_autopsy_date"`
	Imagingnote           NullString  `json:"demographic_procedure_agree_consent_imaging_note"`
	Puncturenote          NullString  `json:"demographic_procedure_agree_consent_lumbar_puncture_note"`
	Petnote               NullString  `json:"demographic_procedure_agree_consent_pet_note"`
	LPProtoTitle          NullString  `json:"lp_protocol_title"`
	MRIProtoTitle         NullString  `json:"mri_protocol_title"`
	AmyProtoTitle         NullString  `json:"pet_amy_protocol_title"`
	TauProtoTitle         NullString  `json:"pet_tau_protocol_title"`
	SkinProtoTitle        NullString  `json:"skin_protocol_title"`
	WantsDiagnosis        NullString  `json:"wants_diagnosis"`
	WantsNeuropsych       NullString  `json:"wants_neuropsych"`
	WantsBiomarker        NullString  `json:"wants_biomarker"`
	FeedbackTo            NullString  `json:"feedback_to"`
	InterventionTrial     NullString  `json:"agree_to_intervention_trial"`
	Visits                []DWSVisits `json:"visits"`
}

type DWSVisits struct {
	YrInStudy         NullInt64  `json:"yr_in_study"`
	VisitDate         NullDate   `json:"visit_date"`
	ContactMemoryProb NullString `json:"contact_memory_prob"`
	NeuroDx           NullString `json:"neuro_dx"`
	Dx                NullString `json:"dx"`
	Mmse              NullString `json:"mmse"`
	Moca              NullString `json:"moca"`
	MocaMis           NullString `json:"moca_mis"`
	TMoca             NullString `json:"t_moca"`
	Drs               NullString `json:"drs"`
	CdrGlob           NullString `json:"cdr_glob"`
	SourceProtocol    NullString `json:"source_protocol"`
	CogComment        NullString `json:"cog_comment"`
}

type DWSSubjectReferred struct {
	ProtocolID  NullInt64  `tbl:"tbl_subject_referred" json:"protocol_id" validate:"omitempty"`
	StatusDate  NullDate   `tbl:"tbl_subject_referred" json:"subject_referred_status_date" validate:"omitempty"`
	StatusCombo NullString `tbl:"tbl_subject_referred" json:"subject_referred_status_combo" validate:"omitempty"`
}

type DWSAccessor interface {
	ReadByID(id int64) (DWS, error)
	FetchDWSSubjectReferred(id int64) ([]DWSSubjectReferred, error)
}

func GetSUBDWSRenderer(Sub_Dws []DWSSubjectReferred) render.Renderer {
	return &getRenderer[DWSSubjectReferred]{
		Data:           Sub_Dws,
		HTTPStatusCode: 200,
	}
}

func GetDWSRenderer(Dwses []DWS) render.Renderer {
	return &getRenderer[DWS]{
		Data:           Dwses,
		HTTPStatusCode: 200,
	}
}
