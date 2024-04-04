package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectReferredTablename = `tbl_subject_referred`

var subjectReferredQuerySelectClause = fmt.Sprintf(`
SELECT
	A.id,
	A.create_date,
	A.create_by,
	C.initial_contact_date              AS initial_contact_date,
	A.subject_id                        AS subject_id,
  A.protocol_id                     	AS protocol_id,
	B.adrcid                         		AS adrcid,
	A.protocol_key                      AS protocol_key,
	B.hispanic                          AS hispanic,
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

var subjectReferredQueryByProtocolID = fmt.Sprintf(`
%s
WHERE       protocol_id = $1
ORDER BY    B.adrcid
`, subjectReferredQuerySelectClause)

var subjectReferredQueryByID = fmt.Sprintf(`
%s
WHERE       A.id = $1
ORDER BY    B.adrcid
`, subjectReferredQuerySelectClause)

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
	COALESCE(A.protocol_key, '')										AS protocol_key,
	COALESCE(B.referral_source_combo, '')           AS referral_source_combo,
	COALESCE(C.title, '')                           AS title,
	D.adrcid                         								AS adrcid
FROM        %s as A
LEFT JOIN   %s as B ON A.subject_id = B.subject_id
LEFT JOIN   %s as C ON A.protocol_id = C.id
LEFT JOIN   %s as D ON A.subject_id = D.id
WHERE       A.subject_id = $1
ORDER BY    C.title
`, subjectReferredTablename, recruitmentInfoTablename, protocolTablename, subjectTablename)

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

func (client subjectReferredClient) readByID(id int64) (domain.SubjectReferred, error) {
	subjectReferred := domain.SubjectReferred{}

	err := client.DBClient.DB().Get(&subjectReferred, subjectReferredQueryByID, id)

	return subjectReferred, err
}

func (client subjectReferredClient) Update(id int64, subjectReferred domain.SubjectReferred, fields []string) (domain.SubjectReferred, error) {
	emptySubjectReferred := domain.SubjectReferred{}
	oldSubjectReferred, err := client.readByID(id)
	if err != nil {
		return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		return oldSubjectReferred, err
	}

	tx := client.DBClient.DB().MustBegin()
	/*updateStmts, err := GenerateUpdateStatements(*tx, subjectReferred, fields, map[string][]string{
		subjectReferredTablename: {"id", "id"},
		subjectTablename:         {"id", "subject_id"},
		recruitmentInfoTablename: {"subject_id", "subject_id"},
		subjectScreenTableName:   {"subject_id", "subject_id"},
		protocolTablename:        {"id", "protocol_id"},
	})*/

	subjectReferred.ID = id
	subjectReferred.SubjectID = oldSubjectReferred.SubjectID
	subjectReferred.ProtocolID = oldSubjectReferred.ProtocolID

	_, err = ProcessMultiTableInsert(*tx, subjectReferred, map[string][][]string{
		subjectReferredTablename: {{"id", "id"}},
		subjectTablename:         {{"id", "subject_id"}},
		recruitmentInfoTablename: {{"subject_id", "subject_id"}},
		subjectScreenTableName:   {{"subject_id", "subject_id"}},
		protocolTablename:        {{"id", "protocol_id"}},
	}, true)
	if err != nil {
		return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update: %s", err)
	}

	return client.readByID(id)

	/*if err != nil {
		return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(subjectReferred); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptySubjectReferred, fmt.Errorf("UPDATE failure on subjectReferred! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id)*/
}

// Create implements domain.subjectReferredAccessor.
// Return ID of subjectReferred inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client subjectReferredClient) Create(subjectReferred domain.SubjectReferred) (int64, error) {
	//var id int64
	//var id_main int64
	tx := client.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, subjectReferred, map[string][][]string{
		subjectReferredTablename: {{"id", "id"}},
		subjectTablename:         {{"id", "subject_id"}},
		recruitmentInfoTablename: {{"subject_id", "subject_id"}},
		subjectScreenTableName:   {{"subject_id", "subject_id"}},
		protocolTablename:        {{"id", "protocol_id"}},
	}, false)
	if err != nil {
		return -1, fmt.Errorf("subjectReferredClient.Create: %s", err)
	}

	return newIDMap[subjectReferredTablename], nil

	/*insertStmts, err := GenerateInsertStatements(*tx, subjectReferred)
	if err != nil {
		return -1, fmt.Errorf("subjectReferredClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, subjectReferred); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return -1, fmt.Errorf("subjectReferredClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return -1, fmt.Errorf("subjectReferredClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
		if strings.Contains(namedStmt.QueryString, subjectReferredTablename) {
			id_main = id
		}
	}
	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("subjectReferredClient.Create commit transaction error: %s", commitErr)
	}

	return id_main, nil*/
}

// Need to test
// DeleteByID implements domain.SubjectReferredAccessor.
// DeleteByID entry from SubjectReferred table by ID.
// Return error if deletion is unsuccessful.
func (client subjectReferredClient) DeleteByID(id int64) error {
	return client.DBClient.DeleteByID(id, subjectReferredTablename)
}
