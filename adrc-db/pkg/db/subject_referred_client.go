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
    COALESCE(protocol_key, "")                      AS protocol_key,
    COALESCE(subject_referred_status_id, 0)         AS subject_referred_status_id,
    subject_referred_status_date                    AS subject_referred_status_date,
    COALESCE(subject_referred_status_reason, "")    AS subject_referred_status_reason,
    COALESCE(subject_referred_status_comment, "")   AS subject_referred_status_comment
`

var subjectReferredQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", subjectReferredSelectClause, subjectReferredTablename, orderClause)
var subjectReferredQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = ?\n%s", subjectReferredSelectClause, subjectReferredTablename, orderClause)
var subjectReferredQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id > ?\n%s\nLIMIT ?", subjectReferredSelectClause, subjectReferredTablename, orderClause)
var subjectReferredQueryCount = fmt.Sprintf(`
SELECT count(id)
FROM %s
`, subjectReferredTablename)

type subjectReferredClient struct {
	DBClient domain.DBAccessor
}

// ReadByID implements domain.SubjectReferredAccessor.
// Return SubjectReferred entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client subjectReferredClient) ReadBySubjectID(id int) (domain.SubjectReferred, error) {
	subjectReferred := domain.SubjectReferred{}

	err := client.DBClient.DB().Get(&subjectReferred, subjectReferredQueryByID, id)

	return subjectReferred, err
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
