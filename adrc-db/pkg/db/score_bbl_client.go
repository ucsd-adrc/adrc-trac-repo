package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const scoreBblTablename = `tbl_visits`
const scoreBblSelectClause = `
SELECT
	id,
	create_date,
	create_by,
	subject_id,
	yr_in_study,
	mmse_date,
	mmse,
	moca_date,
	moca,
	drs_date,
	drs,
	dx_date,
	dx,
	cdr_date,
	cdr_glob,
	neuro_date,
	neuro_dx,
	visit_date,
	lm_date,
	lm_immediate_recall,
	lm_delayed_recall,
	cs_date
	cs_immediate_recall,
	cs_delayed_recall,
	source_protocol,
	subjective_complaint_date,
	subjective_complaint,
	cog_comment,
	moca_mis,
	t_moca
`

var scoreBblQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", scoreBblSelectClause, scoreBblTablename, orderClause)

var scoreBblQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, scoreBblTablename)

var scoreBblQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, scoreBblTablename)

type scoreBblClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.ScoreBblAccessor.
func (client scoreBblClient) Create(scoreBbl domain.ScoreBbl) (int64, error) {
	var id int64
	tx := client.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, scoreBbl)
	if err != nil {
		return -1, fmt.Errorf("scoreBblClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, scoreBbl); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return -1, fmt.Errorf("scoreBblClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return -1, fmt.Errorf("scoreBblClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}
	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("scoreBblClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

func (client scoreBblClient) Update(id int64, scoreBbl domain.ScoreBbl, fields []string) (domain.ScoreBbl, error) {
	panic("unimplemented")
}

// Delete implements domain.ScoreBblAccessor.
func (client scoreBblClient) Delete(id int64) error {
	return client.DBClient.DeleteByID(id, scoreBblTablename)

	// panic("unimplemented")
}

// ReadBySubjectID implements domain.ScoreBblAccessor.
// Return scoreBbl entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client scoreBblClient) ReadBySubjectID(subjId int64) ([]domain.ScoreBbl, error) {
	scoreBbl := []domain.ScoreBbl{}

	err := client.DBClient.DB().Select(&scoreBbl, scoreBblQueryBySubjectID, subjId)

	return scoreBbl, err
}

func NewScoreBblClient(msc domain.DBAccessor) domain.ScoreBblAccessor {
	return scoreBblClient{
		DBClient: msc,
	}
}

func (client scoreBblClient) GetTableCount() (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, scoreBblQueryCount)

	return count, err
}

func (client scoreBblClient) GetMaxID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, scoreBblQueryMaxID)

	return id, err
}
