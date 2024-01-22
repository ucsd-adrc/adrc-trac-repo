package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectReferredTablename = `tbl_subject_referred`
const subjectReferredSelectClause = `
SELECT
    id,
    create_date,
    create_by,
    subject_id,
    COALESCE(protocol_id, 0)                        AS protocol_id,
    COALESCE(protocol_key, '')                      AS protocol_key,
    COALESCE(subject_referred_status_id, 0)         AS subject_referred_status_id,
    subject_referred_status_date                    AS subject_referred_status_date,
    COALESCE(subject_referred_status_reason, '')    AS subject_referred_status_reason,
    COALESCE(subject_referred_status_comment, '')   AS subject_referred_status_comment
`

var subjectReferredQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", subjectReferredSelectClause, subjectReferredTablename, orderClause)
var subjectReferredQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", subjectReferredSelectClause, subjectReferredTablename, orderClause)
var subjectReferredQueryCount = fmt.Sprintf(`
SELECT count(id)
FROM %s
`, subjectReferredTablename)

var subjectReferredQueryByProtocolID = fmt.Sprintf(`
SELECT
	A.id,
    A.create_date,
    A.create_by,
    A.subject_id,
    COALESCE(A.protocol_id, 0)                      AS protocol_id,
    COALESCE(A.protocol_key, '')                    AS protocol_key,
    COALESCE(A.subject_referred_status_id, 0)       AS subject_referred_status_id,
    A.subject_referred_status_date                  AS subject_referred_status_date,
    COALESCE(A.subject_referred_status_reason, '')  AS subject_referred_status_reason,
    COALESCE(A.subject_referred_status_comment, '') AS subject_referred_status_comment,
    COALESCE(B.first_name, '')                              AS first_name,
    COALESCE(B.last_name, '')                               AS last_name,
    COALESCE(B.regtry_id, 0)                                AS regtry_id,
    C.initial_contact_date                                  AS initial_contact_date,
    COALESCE(C.referral_source_id, 0)                       AS referral_source_id,
    COALESCE(C.referring_physician_name, '')                AS referring_physician_name,
    COALESCE(D.hispanic, '')                                AS demographic_hispanic,
    COALESCE(D.demographic_language_1, '')                  AS demographic_language_1,
    COALESCE(E.last_dx, '')                                 AS last_dx,
    COALESCE(E.contact_dx, '')                              AS contact_dx
FROM        %s as A
LEFT JOIN   %s as B ON A.subject_id = B.id
LEFT JOIN   %s as C ON C.subject_id = B.id
LEFT JOIN   %s as D ON D.subject_id = B.id
LEFT JOIN   %s as E ON E.subject_id = B.id
WHERE       protocol_id = $1
ORDER BY    B.regtry_id
`, subjectReferredTablename, subjectTablename, recruitmentInfoTablename, subjectDemographicsTablename, subjectmedicalTablename)

var subjectReferredQueryBySubjectID = fmt.Sprintf(`
SELECT
    A.id,
    A.create_date,
    A.create_by,
    A.subject_id                                    AS subject_id,
    COALESCE(A.protocol_id, 0)                      AS protocol_id,
    A.subject_referred_status_date                  AS subject_referred_status_date,
    COALESCE(A.subject_referred_status_id, 0)       AS subject_referred_status_id,
    COALESCE(A.subject_referred_status_reason, '')  AS subject_referred_status_reason,
    COALESCE(A.subject_referred_status_comment, '') AS subject_referred_status_comment,
    COALESCE(B.referral_source_id, 0)               AS referral_source_id,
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

// ReadRange implements domain.SubjectReferredAccessor.
// Return a range of SubjectReferred entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned subjectReferred as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (client subjectReferredClient) ReadRange(offset int, limit int) ([]domain.SubjectReferred, int, error) {
	subjectReferreds := []domain.SubjectReferred{}
	var count int

	if err := client.DBClient.DB().Get(&count, subjectReferredQueryCount); err != nil {
		return subjectReferreds, count, err
	}

	if limit == 0 {
		subjectReferreds, err := client.ReadAll()
		if err != nil {
			return subjectReferreds, count, err
		}

		return subjectReferreds, count, nil
	}

	if err := client.DBClient.DB().Select(&subjectReferreds, subjectReferredQueryLimit, offset, limit); err != nil {
		return make([]domain.SubjectReferred, 0), count, err
	}

	return subjectReferreds, count, nil
}

// ReadAll implements domain.SubjectReferredAccessor.
// Return list of all SubjectReferreds currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (client subjectReferredClient) ReadAll() ([]domain.SubjectReferred, error) {
	subjectReferreds := []domain.SubjectReferred{}

	if err := client.DBClient.DB().Select(&subjectReferreds, subjectReferredQueryAll); err != nil {
		return make([]domain.SubjectReferred, 0), err
	}

	return subjectReferreds, nil
}

func NewSubjectReferredClient(msc domain.DBAccessor) domain.SubjectReferredAccessor {
	return subjectReferredClient{
		DBClient: msc,
	}
}
