package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectReferredTablename = `tbl_subject_referred`

var subjectReferredSelectProtocolDataClause = fmt.Sprintf(`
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
`, subjectReferredTablename, subjectTablename, recruitmentInfoTablename, subjectScreenTableName)

var subjectReferredQueryByProtocolID = fmt.Sprintf(`%s
WHERE       protocol_id = $1
ORDER BY    B.regtry_id
`, subjectReferredSelectProtocolDataClause)

var subjectReferredQueryProtocolDataByID = fmt.Sprintf(`%s
WHERE      A.id = $1
ORDER BY   B.regtry_id
`, subjectReferredSelectProtocolDataClause)

var subjectReferredSelectSubjectDataClause = fmt.Sprintf(`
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
`, subjectReferredTablename, recruitmentInfoTablename, protocolTablename)

var subjectReferredQueryBySubjectID = fmt.Sprintf(`%s
WHERE       A.subject_id = $1
ORDER BY    C.title
`, subjectReferredSelectSubjectDataClause)

var subjectReferredQuerySubjectDataByID = fmt.Sprintf(`%s
WHERE       A.id = $1
ORDER BY    C.title
`, subjectReferredSelectSubjectDataClause)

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

// readByID is an internal util function that retrieves via id (not protocol_id nor subject_id)
// Returns the
func (client subjectReferredClient) readByID(id int64, by string) (domain.SubjectReferred, error) {
	subjectReferred := domain.SubjectReferred{}
	query := ""

	if by == "subject" {
		query = subjectReferredQuerySubjectDataByID
	} else if by == "protocol" {
		query = subjectReferredQueryProtocolDataByID
	} else {
		return subjectReferred, fmt.Errorf("expected 'by' to be either \"subject\" or \"protocol\", but received: %s", by)
	}
	err := client.DBClient.DB().Get(&subjectReferred, query, id)

	return subjectReferred, err
}

// Update implements domain.SubjectReferredAccessor.
func (client subjectReferredClient) Update(id int64, payload domain.SubjectReferred, fields []string, by string) (domain.SubjectReferred, error) {
	emptySubjectReferred := domain.SubjectReferred{}
	oldSubjecReferred, err := client.readByID(id, by)
	if err != nil {
		return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		return oldSubjecReferred, err
	}

	tx := client.DBClient.DB().MustBegin()
	updateStmts, err := GenerateUpdateStatements(*tx, payload, fields, map[string][]string{
		subjectReferredTablename: {"ID", "id"},
		protocolTablename:        {"ID", "protocol_id"},
		subjectTablename:         {"ID", "subject_id"},
		recruitmentTableName:     {"subject_id", "subject_id"},
		subjectScreenTableName:   {"subject_id", "subject_id"},
	})

	payload.ID = id
	payload.SubjectID = oldSubjecReferred.SubjectID
	payload.ProtocolID = oldSubjecReferred.ProtocolID
	if err != nil {
		return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update GenerateUpdateStatements error: %s", err)
	}

	for _, namedStmmt := range updateStmts {
		if _, err := namedStmmt.Exec(payload); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update executing UPDATE criticil error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptySubjectReferred, fmt.Errorf("UPDATE failure on subjectReferred! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id, by)
}

func NewSubjectReferredClient(msc domain.DBAccessor) domain.SubjectReferredAccessor {
	return subjectReferredClient{
		DBClient: msc,
	}
}
