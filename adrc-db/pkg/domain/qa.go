package domain

import (
	"github.com/go-chi/render"
)

type QryMailingList struct {
	ContactType                  NullString `json:"contact_type"`
	AdrcID                       NullInt64  `json:"adrc_long_id"`
	LastName                     NullString `json:"last_name"`
	FirstName                    NullString `json:"first_name"`
	ContactLastName              NullString `json:"contact_last_name"`
	ContactFirstName             NullString `json:"contact_first_name"`
	MiddleName                   NullString `json:"middle_name"`
	Salutation                   NullString `json:"salutation"`
	AddressStreet1               NullString `json:"mailing_address_street1"`
	AddressStreet2               NullString `json:"mailing_address_street2"`
	AddressCity                  NullString `json:"mailing_address_city"`
	AddressState                 NullString `json:"mailing_address_state"`
	AddressZip                   NullString `json:"mailing_address_zip"`
	MailingAddress               NullString `json:"is_mailing_address_combo"`
	SubjectStatus                NullString `json:"subject_status"`
	DemographicLanguage1         NullString `json:"demographic_language_1"`
	DemographicLanguage2         NullString `json:"demographic_language_2"`
	DemographicLanguageTesting   NullString `json:"demographic_language_testing"`
	DemographicLanguageCaregiver NullString `json:"demographic_language_caregiver"`
	EmailPrimary                 NullString `json:"email_primary"`
}

type QrySubjectsContactsList struct {
	AdrcID                    NullInt64  `json:"adrc_long_id"`
	Email                     NullString `json:"email_primary"`
	ID                        int64      `json:"id"`
	SubjectID                 int64      `json:"subject_id"`
	ContactType               NullString `json:"contact_type"`
	RelationshipWithSubject   NullString `json:"relationship_with_subject"`
	LiveWithSubject           NullBool   `json:"live_with_subject"`
	IsMailingAddressCombo     NullString `json:"is_mailing_address_combo"`
	AgreeContactForScheduling NullString `json:"agree_contact_for_scheduling_combo"`
	AutopsyContact            NullBool   `json:"autopsy_contact"`
	FirstName                 NullString `json:"first_name"`
	MiddleName                NullString `json:"middle_name"`
	LastName                  NullString `json:"last_name"`
	Salutation                NullString `json:"salutation"`
	IncludeInEmailBlasts      NullBool   `json:"include_in_email_blasts"`
	AddressStreet1            NullString `json:"mailing_address_street1"`
	AddressStreet2            NullString `json:"mailing_address_street2"`
	AddressCity               NullString `json:"mailing_address_city"`
	AddressState              NullString `json:"mailing_address_state"`
	AddressZip                NullString `json:"mailing_address_zip"`
	Comment                   NullString `json:"comment"`
	EmailSecondary            NullString `json:"email_secondary"`
	PhonePrimary              NullString `json:"phone_primary"`
	PhonePrimaryMobile        NullString `json:"phone_primary_mobile"`
	PhoneAlt                  NullString `json:"phone_alt"`
	PhoneAltMobile            NullString `json:"phone_alt_mobile"`
}

type QryEmailingStaff struct {
	Email        NullString `json:"email_primary"`
	LastName     NullString `json:"last_name"`
	FirstName    NullString `json:"first_name"`
	IsActive     NullBool   `json:"is_active"`
	IsFromUCSD   NullBool   `json:"is_from_ucsd"`
	HasClinician NullBool   `json:"has_clinician"`
}

type QryEmailingList struct {
	Email                            NullString `json:"email_primary"`
	SubjectID                        NullInt64  `json:"subject_id"`
	ContactType                      NullString `json:"contact_type"`
	SubjectStatus                    NullString `json:"subject_status"`
	SubjectDemographicConsentContact NullString `json:"subject_demographic_consent_contact"`
	SubjectDemographicConsentDate    NullDate   `json:"subject_demographic_consent_date"`
	IncludeInEmailBlasts             NullBool   `json:"include_in_email_blasts"`
	Hispanic                         NullString `json:"hispanic"`
	LastDx                           NullString `json:"last_dx"`
	Language1                        NullString `json:"demographic_language_1"`
	Language1Degree                  NullString `json:"demographic_language_1_degree"`
	Language2                        NullString `json:"demographic_language_2"`
	Language2Degree                  NullString `json:"demographic_language_2_degree"`
}

type QryNeuroNotEnteredAtSDSC struct {
	AdrcID    NullInt64  `json:"adrc_long_id"`
	SubjectID int64      `json:"subject_id"`
	YrInStudy NullInt64  `json:"yr_in_study"`
	NeuroDate NullDate   `json:"neuro_date"`
	VisitMD   NullInt64  `json:"visit_md"`
	NeuroDx   NullString `json:"neuro_dx"`
}

type QrySubjectLabLP struct {
	AdrcLongID               NullInt64  `json:"adrc_long_id"`
	SubjectDemographicGender NullString `json:"demographic_sex_at_birth"`
	Age                      NullString `json:"age"`
	LstDx                    NullString `json:"last_dx"`
	SubjectID                int64      `json:"subject_id"`
	DateExtracted            NullDate   `json:"lp_date_extracted"`
	ProtocolID               NullInt64  `json:"protocol_id"`
	CcsExtracted             NullInt64  `json:"lp_ccs_extracted"`
	Notes                    NullString `json:"notes"`
	ADRCVis                  NullInt64  `json:"adrc_visit"`
	CSFID                    NullString `json:"lp_csfid"`
	Analyzed                 NullString `json:"lp_analyzed"`
	DateBioStacCollected     NullDate   `json:"lp_date_ncrad_collected"`
	DateBioStacSent          NullDate   `json:"lp_date_ncrad_sent"`
	DateLocalLabSent         NullDate   `json:"lp_date_local_lab_sent"`
	DateScheduled            NullDate   `json:"lp_date_scheduled"`
	ProtocolTitle            NullString `json:"protocol_title"`
	StatusCombo              NullString `json:"subject_referred_status_combo"`
	StatusDate               NullDate   `json:"subject_referred_status_date"`
}

type QrySubjectLabMri struct {
	AdrcLongID            NullInt64  `json:"adrc_long_id"`
	DemographicSexAtBirth NullString `json:"demographic_sex_at_birth"`
	Age                   NullInt64  `json:"age"`
	LastDx                NullString `json:"last_dx"`
	SubjectID             NullInt64  `json:"subject_id"`
	ProtocolID            NullInt64  `json:"protocol_id"`
	DateScanned           NullDate   `json:"scanned_date"`
	ScannerType           NullString `json:"combo_scanner_type"`
	ScannerLocation       NullString `json:"combo_scanner_location"`
	ScanAvailable         NullString `json:"scan_available"`
	Notes                 NullString `json:"notes"`
	VMRIAnalyzed          NullString `json:"vmri_analyzed"`
	ProtocolTitle         NullString `json:"protocol_title"`
	StatusCombo           NullString `json:"subject_referred_status_combo"`
	StatusDate            NullDate   `json:"subject_referred_status_date"`
}

type QrySubjectLabPet struct {
	AdrcLongID               NullInt64  `json:"adrc_long_id"`
	SubjectDemographicGender NullString `json:"demographic_sex_at_birth"`
	Age                      NullString `json:"age"`
	LstDx                    NullString `json:"last_dx"`
	SubjectID                int64      `json:"subject_id"`
	ProtocolID               NullInt64  `json:"protocol_id"`
	DateScanned              NullDate   `json:"scanned_date"`
	ImageAvailable           NullString `json:"combo_scan_available"`
	ImageType                NullString `json:"combo_pet_image_type"`
	ProtocolTitle            NullString `json:"protocol_title"`
	StatusCombo              NullString `json:"subject_referred_status_combo"`
	StatusDate               NullDate   `json:"subject_referred_status_date"`
}

type QrySubjectReferredLabCount struct {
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
	AdrcLongID                    NullInt64 `json:"adrc_long_id"`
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
	AdrcLongID                    NullInt64  `json:"adrc_long_id"`
	LastName                      NullString `json:"last_name"`
	FirstName                     NullString `json:"first_name"`
	YrInStudy                     NullInt64  `json:"yr_in_study"`
	NurseFirstName                NullString `json:"nurse_first_name"`
	Exam                          NullDate   `json:"exam"`
	MD                            NullString `json:"md"`
	Neuro                         NullDate   `json:"neuro"`
	Psychometrist                 NullString `json:"psychometrist"`
	PsychDate                     NullDate   `json:"psych_date"`
	SubjectStatusDescription      NullString `json:"subject_status_description"`
	ReferralSourceCombo           NullString `json:"referral_source_combo"`
	FacilitatingProgramCombo      NullString `json:"facilitating_program_combo"`
	ClinicalImpression            NullString `json:"clinical_impression"`
	LastDx                        NullString `json:"last_dx"`
	SubjectID                     int64      `json:"subject_id"`
	Expr1                         float64    `json:"expr1"`
	Hispanic                      NullString `json:"hispanic"`
	InitialContactDate            NullDate   `json:"initial_contact_date"`
	EnrollmentDate                NullDate   `json:"enrollment_date"`
	AgreeToReleaseAddressToDriver NullBool   `json:"demographic_agree_to_release_address_to_driver"`
	VisitTransportationProvided   NullBool   `json:"visit_transportation_provided"`
}

type QryConsentAutopsy struct {
	SubjectID                          int64      `json:"id"`
	AdrcLongID                         NullInt64  `json:"adrc_long_id"`
	LastName                           NullString `json:"last_name"`
	FirstName                          NullString `json:"first_name"`
	DemographicProcedureConsentAutopsy NullString `json:"demographic_procedure_consent_autopsy"`
	SubjectStatus                      NullString `json:"subject_status"`
}

type QryOldPendingProtocols struct {
	ProtocolTitle NullString `json:"protocol"`
	TRACID        int64      `json:"tracid"`
	AdrcLongId    NullInt64  `json:"adrc_long_id"`
	StatusCombo   NullString `json:"status"`
	StatusDate    NullDate   `json:"status_date"`
	StatusReason  NullString `json:"status_reason"`
	StatusComment NullString `json:"status_comment"`
}

type QryNursingLabel struct {
	SubjectID     int64      `json:"subject_id"`
	AdrcLongId    NullString `json:"adrc_long_id"`
	Initials      NullString `json:"initials"`
	ExamDate      NullDate   `json:"exam_date"`
	YrInStudy     NullInt64  `json:"yr_in_study"`
	NurseInitials NullString `json:"nurse_initials"`
	NurseId       NullString `json:"nurse_id"`
}

type QryCgReferralInfo1 struct {
	SubjectID                   int64      `json:"id"`
	AdrcID                      NullInt64  `json:"adrc_long_id"`
	Dob                         NullString `json:"dob"`
	DemographicSexAtBirth       NullString `json:"demographic_sex_at_birth"`
	Hispanic                    NullString `json:"hispanic"`
	SubjectStatus               NullString `json:"subject_status"`
	DemographicConsentCareGiver NullString `json:"demographic_consent_caregiver"`
	InitialContactDate          NullDate   `json:"initial_contact_date"`
	ReferralSourceCombo         NullString `json:"referral_source_combo"`
	FacilitatingProgramCombo    NullString `json:"facilitating_program_combo"`
	ReferringClinicianName      NullString `json:"referring_clinician_name"`
	ReferralComments            NullString `json:"referral_comments"`
	ProtocolID                  NullInt64  `json:"protocol_id"`
	StatusCombo                 NullString `json:"subject_referred_status_combo"`
	StatusReason                NullString `json:"subject_referred_status_reason"`
	StatusComment               NullString `json:"subject_referred_status_comment"`
	StatusDate                  NullDate   `json:"subject_referred_status_date"`
}

type QueryAccessor[T any] interface {
	ReadByID(*[]T, int64) error
	ReadAll(*[]T, string) error
	ReadByIDAndYrInStudy(*[]T, int64, int64) error
}

func GetQueryRenderer[T any](data []T) render.Renderer {
	return &getRangeRenderer[T]{
		Data:           data,
		HTTPStatusCode: 200,
	}
}

func CSVRenderer[T any](data []T) render.Renderer {
	return &csvRenderer[T]{
		Data:           data,
		HTTPStatusCode: 200,
	}
}
