package db

import (
	"fmt"
	"reflect"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectReferredLabRecordCountViewname = `adrc.qry_subject_referred_lab_record_count`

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

var subjectReferredLabCountsQueryByID = fmt.Sprintf(`
SELECT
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
	case reflect.TypeOf(domain.QrySubjectReferredLabCounts{}):
		query = subjectReferredLabCountsQueryByID
	}

	return client.DBClient.DB().Select(dest, query, id)
}
