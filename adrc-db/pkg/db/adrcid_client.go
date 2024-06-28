package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

//const non_hispanic_seq = `seq_non_hispanic_adrcid`
//const hispanic_seq = `seq_hispanic_adrcid`
//const young_onset_seq = `seq_hispanic_adrcid`

const adrcidCurrSelectClause = `
SELECT
	id,
	adrcid,
	(SELECT last_value FROM seq_non_hispanic_adrcid) AS seq_non_hispanic_adrcid,
	(SELECT last_value FROM seq_hispanic_adrcid) AS seq_hispanic_adrcid,
	(SELECT last_value FROM seq_hispanic_adrcid) AS seq_young_onset_adrcid
`

//const adrcidNextSelectClause = `
//SELECT
//	id,
//	adrcid,
//	(nextval('seq_non_hispanic_adrcid')) AS seq_non_hispanic_adrcid,
//	(nextval('seq_hispanic_adrcid')) AS seq_hispanic_adrcid,
//	(nextval('seq_hispanic_adrcid')) AS seq_young_onset_adrcid
//`

// var adrcidQueryNextBySubjectID = fmt.Sprintf("%s\nFROM %s \nWHERE id = $1\n%s", adrcidNextSelectClause, subjectTablename, orderClause)
var adrcidQueryCurrBySubjectID = fmt.Sprintf("%s\nFROM %s \nWHERE id = $1\n%s", adrcidCurrSelectClause, subjectTablename, orderClause)

type adrcidClient struct {
	DBClient domain.DBAccessor
}

func NewAdrcidClient(msc domain.DBAccessor) domain.AdrcidAccessor {
	return adrcidClient{
		DBClient: msc,
	}
}

// ReadBySubjectID implements domain.ContactsLogAccessor.
// Return ContactsLog entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client adrcidClient) ReadBySubjectID(subjId int64) ([]domain.Adrcid, error) {
	adrcid := []domain.Adrcid{}

	err := client.DBClient.DB().Select(&adrcid, adrcidQueryCurrBySubjectID, subjId)

	return adrcid, err
}

func (client adrcidClient) readBySubjectID(subjId int64) (domain.Adrcid, error) {
	adrcid := domain.Adrcid{}

	err := client.DBClient.DB().Get(&adrcid, adrcidQueryCurrBySubjectID, subjId)

	return adrcid, err
}

func (client adrcidClient) Update(subjId int64, seq string) (domain.Adrcid, error) {
	emptyAdrcid := domain.Adrcid{}
	oldAdrcid, err := client.readBySubjectID(subjId)
	if err != nil {
		return emptyAdrcid, fmt.Errorf("adrcidClient.Update issue looking up by id [%d] %s", subjId, err)
	}

	tx := client.DBClient.DB().MustBegin()
	query := fmt.Sprintf(`UPDATE %s SET adrcid=nextval('%s') WHERE id=:id`, subjectTablename, seq)
	namedStmt, err := tx.PrepareNamed(query)

	if err != nil {
		return emptyAdrcid, fmt.Errorf("adrcidClient.Update UpdateStatement error: %s", err)
	}

	if _, err := namedStmt.Exec(oldAdrcid); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptyAdrcid, fmt.Errorf("adrcidClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		return emptyAdrcid, fmt.Errorf("adrcidClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyAdrcid, fmt.Errorf("UPDATE failure on adrcid! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readBySubjectID(subjId)
}
