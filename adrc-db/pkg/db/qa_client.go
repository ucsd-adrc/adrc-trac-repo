package db

import (
	"fmt"
	"log/slog"
	"reflect"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const subjectReferredLabRecordCountViewname = `qry_subject_referred_lab_record_count`
const schedulingBeataViewname = `qry_scheduling_beata`
const consentAutopsyViewname = `qry_consent_autopsy`
const beataAlgorithmViewname = `qry_beata_algorithm`
const subjectLabLPViewname = `qry_subject_lab_lp`
const subjectLabMriViewname = `qry_subject_lab_mri`
const subjectLabPetViewname = `qry_subject_lab_pet`
const mailingListViewname = `qry_mailing_list`
const mailingListHispanicViewname = `qry_mailing_list_hispanic`
const neuroNotEnteredSDSCViewname = `qry_neuro_not_entered_at_sdsc`
const oldPendingProtocolsname = `qry_old_pending_protocols`
const emailingListActiveViewname = `qry_emailing_list_active`
const emailingListViewname = `qry_emailing_list`
const emailingListEBlastsOKViewname = `qry_emailing_list_eblasts_ok`
const emailingListEBlastsOKNoLongViewname = `qry_emailing_list_eblasts_ok_no_long`
const emailingStaffViewname = `qry_emailing_staff`
const subjectContactsListViewname = `qry_subjects_contacts_list`
const nursingLabelViewname = `qry_nursing_label`
const cgReferralInfo1Viewname = `qry_cg_referral_info1`

var subjectRequiredLabCountQueryByID = fmt.Sprintf(`
SELECT
	subject_id,
	protocol_id,
	subject_referred_status_combo,
	mri_count,
	amy_count,
	tau_count,
	pwv_count,
	lp_count
FROM
	%s
WHERE
	subject_id = $1
`, subjectReferredLabRecordCountViewname)

var subjectReferredLabCountQuery = fmt.Sprintf(`
SELECT
	subject_id,
	protocol_id,
	subject_referred_status_combo,
	mri_count,
	amy_count,
	tau_count,
	pwv_count,
	lp_count
FROM
	%s
`, subjectReferredLabRecordCountViewname)

var schedulingBeata = fmt.Sprintf(`
SELECT
	visit_status,
	telephone,
	COALESCE(stat_desc,'')												AS stat_desc,
	adrc_long_id,
	informant,
	last_name,
	first_name,
	mmax_of_yr_in_study,
	exam_date,
	COALESCE(nurse,'') 													AS nurse,
	COALESCE(md,'')														AS md,
	neuro_date,
	COALESCE(psychometrist,'')											AS psychometrist,
	psych_date,
	CONCAT('"', notes, '"')												AS notes,
	COALESCE(hispanic,'')												AS hispanic,
	COALESCE(demographic_language_1,'')									AS demographic_language_1,
	COALESCE(demographic_language_2,'')									AS demographic_language_2,
	COALESCE(demographic_language_testing,'')							AS demographic_language_testing,
	lst_drs,
	lst_drs_dat,
	CONCAT('"', last_dx, '"')											AS last_dx,
	lst_dx_dat,
	COALESCE(demographic_procedure_agree_lumbar_puncture_signed,'')		AS demographic_procedure_agree_lumbar_puncture_signed,
	COALESCE(demographic_procedure_agree_consent_imaging_signed,'')		AS demographic_procedure_agree_consent_imaging_signed,
	age,
	COALESCE(ncrad_blood,'')											AS ncrad_blood,
	demographic_agree_to_release_address_to_driver
FROM 
	%s
`, schedulingBeataViewname)

var beataAlgorithm = fmt.Sprintf(`
SELECT
	adrc_long_id,
	last_name,
	first_name,
	yr_in_study,
	nurse_first_name,
	exam,
	md,
	neuro,
	psychometrist,
	psych_date,
	subject_status_description,
	referral_source_combo,
	facilitating_program_combo,
	clinical_impression,
	CONCAT('"', last_dx, '"')						AS last_dx,
	subject_id,
	expr1,
	hispanic,
	initial_contact_date,
	enrollment_date,
	demographic_agree_to_release_address_to_driver,
	visit_transportation_provided
FROM
	%s
`, beataAlgorithmViewname)

var consentAutopsy = fmt.Sprintf(`
SELECT
	id,
	adrc_long_id,
	last_name,
	first_name,
	demographic_procedure_consent_autopsy,
	subject_status
FROM 
	%s
`, consentAutopsyViewname)

var subjectLabPet = fmt.Sprintf(`
SELECT adrc_long_id,
    demographic_sex_at_birth,
    age,
    CONCAT('"', last_dx, '"') AS last_dx,
    subject_id,
    protocol_id,
    scanned_date,
    combo_scan_available,
    combo_pet_image_type,
    CONCAT('"', protocol_title, '"') AS protocol_title,
    subject_referred_status_combo,
    subject_referred_status_date
FROM
	%s
`, subjectLabPetViewname)

var subjectLabLP = fmt.Sprintf(`
SELECT
	adrc_long_id,
	demographic_sex_at_birth,
	age,
	CONCAT('"', last_dx, '"') AS last_dx,
	subject_id,
	lp_date_extracted,
	protocol_id,
	lp_ccs_extracted,
	CONCAT('"', notes, '"') AS notes,
	adrc_visit,
	lp_csfid,
	lp_analyzed,
	lp_date_ncrad_collected,
	lp_date_ncrad_sent,
	lp_date_local_lab_sent,
	lp_date_scheduled,
	CONCAT('"', protocol_title, '"') AS protocol_title,
	subject_referred_status_combo,
	subject_referred_status_date
FROM
	%s
`, subjectLabLPViewname)

var subjectLabMri = fmt.Sprintf(`
SELECT
	adrc_long_id,
	demographic_sex_at_birth,
	age,
	CONCAT('"', last_dx, '"') AS last_dx,
	subject_id,
	protocol_id,
	scanned_date,
	combo_scanner_type,
	combo_scanner_location,
	scan_available,
	CONCAT('"', notes, '"') AS notes,
	vmri_analyzed,
	CONCAT('"', protocol_title, '"') AS protocol_title,
	subject_referred_status_combo,
	subject_referred_status_date
FROM
	%s
`, subjectLabMriViewname)

var mailingList = fmt.Sprintf(`
SELECT
	contact_type,
    adrc_long_id,
    last_name,
    first_name,
    last_name AS contact_last_name,
    first_name AS contact_first_name,
    middle_name,
    salutation,
    mailing_address_street1,
    mailing_address_street2,
    mailing_address_city,
    mailing_address_state,
    mailing_address_zip,
    is_mailing_address_combo,
    subject_status,
    demographic_language_1,
    demographic_language_2,
    demographic_language_testing,
    demographic_language_caregiver,
    email_primary
FROM
	%s
`, mailingListViewname)

var mailingListHispanic = fmt.Sprintf(`
SELECT
	contact_type,
    adrc_long_id,
    last_name,
    first_name,
    last_name AS contact_last_name,
    first_name AS contact_first_name,
    middle_name,
    salutation,
    mailing_address_street1,
    mailing_address_street2,
    mailing_address_city,
    mailing_address_state,
    mailing_address_zip,
    is_mailing_address_combo,
    subject_status,
    demographic_language_1,
    demographic_language_2,
    demographic_language_testing,
    demographic_language_caregiver,
    email_primary
FROM
	%s
`, mailingListHispanicViewname)
var neuroNotEnteredSDSC = fmt.Sprintf(`
SELECT 
	adrc_long_id, 
	subject_id, 
	yr_in_study, 
	neuro_date, 
	visit_md, 
	neuro_dx
FROM
	%s
`, neuroNotEnteredSDSCViewname)

var cgReferralInfo1 = fmt.Sprintf(`
SELECT 
	id,
    adrc_long_id,
    dob,
    demographic_sex_at_birth,
    hispanic,
    subject_status,
    demographic_consent_caregiver,
    initial_contact_date,
    referral_source_combo,
    facilitating_program_combo,
    referring_clinician_name,
    referral_comments,
    protocol_id,
    subject_referred_status_combo,
    subject_referred_status_reason,
    subject_referred_status_comment,
    subject_referred_status_date
FROM
	%s
`, cgReferralInfo1Viewname)

var oldPendingProtocolsQueryByID = fmt.Sprintf(`
SELECT
	protocol,
	tracid,
	adrc_long_id,
	status,
	status_date,
	status_reason,
	status_comment
FROM
	%s
WHERE
	tracid = $1
`, oldPendingProtocolsname)

var oldPendingProtocols = fmt.Sprintf(`
SELECT
	protocol,
	tracid,
	adrc_long_id,
	status,
	status_date,
	status_reason,
	status_comment
FROM
	%s
`, oldPendingProtocolsname)

var emailingStaff = fmt.Sprintf(`
SELECT
	email_primary,
    last_name,
    first_name,
    is_active,
    is_from_ucsd, 
    has_clinician
FROM
	%s
`, emailingStaffViewname)

var subjectsContactsList = fmt.Sprintf(`
SELECT
	adrc_long_id,
	email_primary,
	subject_id,
	contact_type,
	relationship_with_subject,
	live_with_subject,
	is_mailing_address_combo,
	agree_contact_for_scheduling_combo,
	autopsy_contact,
	first_name,
	middle_name,
	last_name,
	salutation,
	include_in_email_blasts,
	mailing_address_street1,
	mailing_address_street2,
	mailing_address_city,
	mailing_address_state,
	mailing_address_zip,
	comment,
	email_secondary,
	phone_primary,
	phone_primary_mobile,
	phone_alt,
	phone_alt_mobile
FROM
	%s
`, subjectContactsListViewname)

func getEmailingListQuery(tableName string) string {
	query := fmt.Sprintf(`
    SELECT
        email_primary,
        subject_id,
        contact_type,
        subject_status,
        subject_demographic_consent_contact,
        subject_demographic_consent_date,
        include_in_email_blasts,
        hispanic,
        last_dx,
        demographic_language_1,
        demographic_language_1_degree,
        demographic_language_2,
        demographic_language_2_degree
    FROM
        %s
    `, tableName)
	return query
}

var nursingLabelQueryByIDAndYrInStudy = fmt.Sprintf(`
SELECT
	subject_id,
	adrc_long_id,
	initials,
	exam_date,
	yr_in_study,
	nurse_initials,
	nurse_id
FROM
	%s
WHERE
	subject_id = $1 AND
	yr_in_study = $2
`, nursingLabelViewname)

type queryClient[T any] struct {
	DBClient domain.DBAccessor
}

func NewQueryClient[T any](msc domain.DBAccessor) domain.QueryAccessor[T] {
	return queryClient[T]{
		DBClient: msc,
	}
}

func (client queryClient[T]) ReadByID(dest *[]T, id int64) error {
	logger.DBLogger.Info("Start", "service", "queryClient", "function", "queryClient.ReadByID")

	var query string

	switch reflect.TypeOf(dest).Elem().Elem() {
	case reflect.TypeOf(domain.QrySubjectReferredLabCount{}):
		query = subjectRequiredLabCountQueryByID
	case reflect.TypeOf(domain.QryOldPendingProtocols{}):
		query = oldPendingProtocolsQueryByID
	}

	err := client.DBClient.DB().Select(dest, query, id)

	if err != nil {
		logger.DBLogger.Error("Error on queryClient.DBClient.DB().Select()", slog.Group(
			"params",
			"dest", dest,
			"query", query,
			"id", id), "error", err.Error(), "service", "queryClient", "function", "queryClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "queryClient", "function", "queryClient.ReadByID")

	return err
}

func (client queryClient[T]) ReadByIDAndYrInStudy(dest *[]T, id int64, yr_in_study int64) error {
	logger.DBLogger.Info("Start", "service", "queryClient", "function", "queryClient.ReadByIDAndYrInStudy")

	var query string

	switch reflect.TypeOf(dest).Elem().Elem() {
	case reflect.TypeOf(domain.QryNursingLabel{}):
		query = nursingLabelQueryByIDAndYrInStudy
	}

	err := client.DBClient.DB().Select(dest, query, id, yr_in_study)

	if err != nil {
		logger.DBLogger.Error("Error on queryClient.DBClient.DB().Select()", slog.Group(
			"params",
			"dest", dest,
			"query", query,
			"id", id), "error", err.Error(), "service", "queryClient", "function", "queryClient.ReadByIDAndYrInStudy")
	}

	logger.DBLogger.Info("Done", "service", "queryClient", "function", "queryClient.ReadByIDAndYrInStudy")

	return err
}

func (client queryClient[T]) ReadAll(dest *[]T, queryType string) error {
	logger.DBLogger.Info("Start", "service", "queryClient", "function", "queryClient.ReadAll")

	var query string

	switch reflect.TypeOf(dest).Elem().Elem() {
	case reflect.TypeOf(domain.QrySubjectReferredLabCount{}):
		query = subjectReferredLabCountQuery
	case reflect.TypeOf(domain.QrySchedulingBeata{}):
		query = schedulingBeata
	case reflect.TypeOf(domain.QryConsentAutopsy{}):
		query = consentAutopsy
	case reflect.TypeOf(domain.QryBeataAlgorithm{}):
		query = beataAlgorithm
	case reflect.TypeOf(domain.QrySubjectLabPet{}):
		query = subjectLabPet
	case reflect.TypeOf(domain.QrySubjectLabLP{}):
		query = subjectLabLP
	case reflect.TypeOf(domain.QrySubjectLabMri{}):
		query = subjectLabMri
	case reflect.TypeOf(domain.QryMailingList{}):
		if queryType == "mailingList" {
			query = mailingList
		} else if queryType == "mailingListHispanic" {
			query = mailingListHispanic
		}
	case reflect.TypeOf(domain.QryNeuroNotEnteredAtSDSC{}):
		query = neuroNotEnteredSDSC
	case reflect.TypeOf(domain.QryCgReferralInfo1{}):
		query = cgReferralInfo1
	case reflect.TypeOf(domain.QryOldPendingProtocols{}):
		query = oldPendingProtocols
	case reflect.TypeOf(domain.QryEmailingList{}):
		if queryType == "emailingListActive" {
			query = getEmailingListQuery(emailingListActiveViewname)
		} else if queryType == "emailingList" {
			query = getEmailingListQuery(emailingListViewname)
		} else if queryType == "emailingListEBlastsOK" {
			query = getEmailingListQuery(emailingListEBlastsOKViewname)
		} else if queryType == "emailingListEBlastsOKNoLong" {
			query = getEmailingListQuery(emailingListEBlastsOKNoLongViewname)
		}
	case reflect.TypeOf((domain.QryEmailingStaff{})):
		query = emailingStaff
	case reflect.TypeOf(domain.QrySubjectsContactsList{}):
		query = subjectsContactsList
	}

	err := client.DBClient.DB().Select(dest, query)

	if err != nil {
		logger.DBLogger.Error("Error on queryClient.DBClient.DB().Select()", slog.Group(
			"params",
			"dest", dest,
			"query", query), "error", err.Error(), "service", "queryClient", "function", "queryClient.ReadAll")
	}

	logger.DBLogger.Info("Done", "service", "queryClient", "function", "queryClient.ReadAll")

	return err
}
