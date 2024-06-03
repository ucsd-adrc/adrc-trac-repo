package db

import (
	"fmt"
	"reflect"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectReferredLabRecordCountViewname = `qry_subject_referred_lab_record_count`
const schedulingBeataViewname = `qry_scheduling_beata`
const beataAlgorithmViewname = `qry_beata_algorithm`

var subjectRequiredLabRecordsQueryByID = fmt.Sprintf(`
SELECT
	A.subject_id,
	A.protocol_id,
	A.subject_referred_status_combo,
	B.require_mri,
	B.require_pet_amyloid,
	B.require_pet_tau,
	B.require_pwv,
	B.require_lumbar_puncture
FROM
	%s AS A LEFT JOIN
	%s AS B ON A.protocol_id = B.id
WHERE
	subject_id = $1
`, subjectReferredTablename, protocolTablename)

var subjectReferredLabCountsQuery = fmt.Sprintf(`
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
	adrcid,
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

var beataAlgorithmQueryByID = fmt.Sprintf(`
SELECT
	adrcid,
	last_name,
	first_name,
	yr_in_study,
	COALESCE(nurse_first_name, '')				AS nurse_first_name,
	exam,
	COALESCE(md, '')							AS md,
	neuro,
	COALESCE(psychometrist, '') 				AS psychometrist,
	psych_date,
	COALESCE(subject_status_description, '')	AS subject_status_description,
	COALESCE(referral_source_combo, '')			AS referral_source_combo,
	COALESCE(facilitating_program_combo, '') 	AS facilitating_program_combo,
	COALESCE(clinical_impression, '')			AS clinical_impression,
	CONCAT('"', last_dx, '"')					AS last_dx,
	subject_id,
	expr1,
	COALESCE(hispanic, '')						AS hispanic,
	initial_contact_date,
	enrollment_date,
	demographic_agree_to_release_address_to_driver,
	visit_transportation_provided
FROM
	%s
`, beataAlgorithmViewname)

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
	case reflect.TypeOf(domain.QrySubjectRequiredLabRecords{}):
		query = subjectRequiredLabRecordsQueryByID
	}

	return client.DBClient.DB().Select(dest, query, id)
}

func (client queryClient[T]) ReadAll(dest *[]T) error {
	var query string

	switch reflect.TypeOf(dest).Elem().Elem() {
	case reflect.TypeOf(domain.QrySubjectReferredLabCounts{}):
		query = subjectReferredLabCountsQuery
	case reflect.TypeOf(domain.QrySchedulingBeata{}):
		query = schedulingBeata
	case reflect.TypeOf(domain.QryBeataAlgorithm{}):
		query = beataAlgorithmQueryByID
	}

	return client.DBClient.DB().Select(dest, query)
}
