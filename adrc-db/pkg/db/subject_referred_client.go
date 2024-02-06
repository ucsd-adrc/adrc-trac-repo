package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectReferredTablename = `tbl_subject_referred`

var subjectReferredQueryByProtocolID = fmt.Sprintf(`
SELECT
	A.id,
	A.create_date,
	A.create_by,
	C.initial_contact_date              AS initial_contact_date,
	A.subject_id                        AS subject_id,
    A.protocol_id                       AS protocol_id,
	B.regtry_id                         AS regtry_id,
	A.protocol_key                      AS protocol_key,
	B.hispanic                          AS demographic_hispanic,
	B.demographic_language_1            AS demographic_language_1,
	B.first_name                        AS first_name,
	B.last_name                         AS last_name,
	B.last_dx                           AS last_dx,
	D.contact_dx                        AS contact_dx,
	A.subject_referred_status_combo     AS subject_referred_status_combo,
	A.subject_referred_status_date      AS subject_referred_status_date,
	A.subject_referred_status_reason    AS subject_referred_status_reason,
	A.subject_referred_status_comment   AS subject_referred_status_comment,
	C.referral_source_combo             AS referral_source_combo,
	C.referring_physician_name          AS referring_physician_name
FROM        %s as A
LEFT JOIN   %s as B ON A.subject_id = B.id
LEFT JOIN   %s as C ON C.subject_id = B.id
LEFT JOIN   %s as D ON D.subject_id = B.id
WHERE       protocol_id = $1
ORDER BY    B.regtry_id
`, subjectReferredTablename, subjectTablename, recruitmentInfoTablename, subjectScreenTableName)

var subjectReferredQueryBySubjectID = fmt.Sprintf(`
SELECT
	A.id,
	A.create_date,
	A.create_by,
	A.subject_id                                    AS subject_id,
	COALESCE(A.protocol_id, 0)                      AS protocol_id,
	A.subject_referred_status_date                  AS subject_referred_status_date,
	COALESCE(A.subject_referred_status_combo, '')   AS subject_referred_status_combo,
	COALESCE(A.subject_referred_status_reason, '')  AS subject_referred_status_reason,
	COALESCE(A.subject_referred_status_comment, '') AS subject_referred_status_comment,
	COALESCE(B.referral_source_combo, '')           AS referral_source_combo,
	COALESCE(C.title, '')                           AS protocol_title
FROM        %s as A
LEFT JOIN   %s as B ON A.subject_id = B.subject_id
LEFT JOIN   %s as C ON A.protocol_id = C.id
WHERE       A.subject_id = $1
ORDER BY    C.title
`, subjectReferredTablename, recruitmentInfoTablename, protocolTablename)

type subjectReferredClient struct {
	DBClient domain.DBAccessor
}

// ReadByProtocolID implements domain.SubjectReferredAccessor.
// Return range of SubjectReferred entry from table associated with given protocol ID.
// Return result as either as an array (empty if no associated SubjectReferred entries).
// Return error if query is unsuccessful.
func (client subjectReferredClient) ReadByProtocolID(protocolId int) ([]domain.SubjectReferred, error) {
	subjectReferreds := []domain.SubjectReferred{}

	err := client.DBClient.DB().Select(&subjectReferreds, subjectReferredQueryByProtocolID, protocolId)

	return subjectReferreds, err
}

// ReadBySubjectID implements domain.SubjectReferredAccessor.
// Return range of SubjectReferred entry from table associated with given subject ID.
// Return result as either as an array (empty if no associated SubjectReferred entries).
// Return error if query is unsuccessful.
func (client subjectReferredClient) ReadBySubjectID(subjectId int) ([]domain.SubjectReferred, error) {
	subjectReferreds := []domain.SubjectReferred{}

	err := client.DBClient.DB().Select(&subjectReferreds, subjectReferredQueryBySubjectID, subjectId)

	return subjectReferreds, err
}

func NewSubjectReferredClient(msc domain.DBAccessor) domain.SubjectReferredAccessor {
	return subjectReferredClient{
		DBClient: msc,
	}
}
