package db

import (
	"fmt"
	"reflect"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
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
	lp_CSFID,
	lp_analyzed,
	lp_date_NCRAD_collected,
	lp_date_NCRAD_sent,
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
    address_street1,
    address_street2,
    address_city,
    address_state,
    address_zip,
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
    address_street1,
    address_street2,
    address_city,
    address_state,
    address_zip,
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

type queryClient[T any] struct {
	DBClient domain.DBAccessor
}

func NewQueryClient[T any](msc domain.DBAccessor) domain.QueryAccessor[T] {
	return queryClient[T]{
		DBClient: msc,
	}
}

func (client queryClient[T]) ReadByID(dest *[]T, id int64) error {
	var query string

	switch reflect.TypeOf(dest).Elem().Elem() {
	case reflect.TypeOf(domain.QrySubjectReferredLabCount{}):
		query = subjectRequiredLabCountQueryByID
	case reflect.TypeOf(domain.QryOldPendingProtocols{}):
		query = oldPendingProtocolsQueryByID
	}

	return client.DBClient.DB().Select(dest, query, id)
}

func (client queryClient[T]) ReadAll(dest *[]T, queryType string) error {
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
		if queryType == "subjectLabPet" {
			query = subjectLabPet
		}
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
	case reflect.TypeOf(domain.QryOldPendingProtocols{}):
		query = oldPendingProtocols
	}

	return client.DBClient.DB().Select(dest, query)
}
