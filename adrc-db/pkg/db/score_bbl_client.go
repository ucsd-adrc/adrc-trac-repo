package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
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
	cog_comment,
	moca_mis,
	t_moca,
	neuro_dx_other,
	contact_memory_prob,
	contact_memory_prob_onset_yr
`

var scoreBblQueryByID = fmt.Sprintf("%s\n FROM %s\nWHERE id = $1\n%s", scoreBblSelectClause, scoreBblTablename, orderClause)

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
func (client scoreBblClient) Create(scoreBbl domain.ScoreBbl) (domain.ScoreBbl, error) {
	logger.DBLogger.Info("Start", "service", "scoreBblClient", "function", "scoreBblClient.Create")

	var id int64
	emptyScoreBbl := domain.ScoreBbl{}
	tx := client.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, scoreBbl)
	if err != nil {
		logger.DBLogger.Error("Error w/ GenerateInsertStatements", "error", err.Error(), "service", "scoreBblClient", "function", "scoreBblClient.Create")
		logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Create")

		return emptyScoreBbl, fmt.Errorf("scoreBblClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, scoreBbl); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				logger.DBLogger.Error("executing INSERT critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "scoreBblClient", "function", "scoreBblClient.Create")
				logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Create")

				return emptyScoreBbl, fmt.Errorf("scoreBblClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			logger.DBLogger.Error("executing INSERT error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "scoreBblClient", "function", "scoreBblClient.Create")
			logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Create")

			return emptyScoreBbl, fmt.Errorf("scoreBblClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}
	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("commit transaction error", "error", commitErr.Error(), "service", "scoreBblClient", "function", "scoreBblClient.Create")
		logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Create")

		return emptyScoreBbl, fmt.Errorf("scoreBblClient.Create commit transaction error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Create")

	return client.readByID(id)
}

func (client scoreBblClient) Update(id int64, scoreBbl domain.ScoreBbl, fields []string) (domain.ScoreBbl, error) {
	logger.DBLogger.Info("Start", "service", "scoreBblClient", "function", "scoreBblClient.Update")

	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Update")

		return client.readByID(id)
	}

	query := CreateUpdateQuery(scoreBblTablename, scoreBbl, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyScoreBbl := domain.ScoreBbl{}

	scoreBbl.ID = id
	if _, err := tx.NamedExec(query, scoreBbl); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on protocol! Unable to rollback", "error", rollbackErr.Error(), "service", "scoreBblClient", "function", "scoreBblClient.Update")
			logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Update")

			return emptyScoreBbl, fmt.Errorf("UPDATE critical error on protocol! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", protocolTablename), "error", err.Error(), "service", "scoreBblClient", "function", "scoreBblClient.Update")
		logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Update")

		return emptyScoreBbl, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", protocolTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on protocol! Unable to complete transactions", "error", commitErr.Error(), "service", "scoreBblClient", "function", "scoreBblClient.Update")
		logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Update")

		return emptyScoreBbl, fmt.Errorf("UPDATE failure on protocol! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Update")

	return client.readByID(scoreBbl.ID)
}

// Delete implements domain.ScoreBblAccessor.
func (client scoreBblClient) Delete(id int64) error {

	logger.DBLogger.Info("Start", "service", "scoreBblClient", "function", "scoreBblClient.Delete")

	err := client.DBClient.DeleteByID(id, scoreBblTablename)

	if err != nil {
		logger.DBLogger.Error("Error w/ scoreBblClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"scoreBblTablename", scoreBblTablename), "error", err.Error(), "service", "scoreBblClient", "function", "scoreBblClient.Delete")
	}

	logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.Delete")

	return err
	// return client.DBClient.DeleteByID(id, scoreBblTablename)
}

// readByID is an internal helper function
// Return scoreBbl entry from table by id
// Return error if unsuccessful
func (client scoreBblClient) readByID(id int64) (domain.ScoreBbl, error) {
	logger.DBLogger.Info("Start", "service", "scoreBblClient", "function", "scoreBblClient.readByID")

	scoreBbl := domain.ScoreBbl{}

	err := client.DBClient.DB().Get(&scoreBbl, scoreBblQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error w/ scoreBblClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&scoreBbl", &scoreBbl,
			"scoreBblQueryByID", scoreBblQueryByID,
			"id", id), "error", err.Error(), "service", "scoreBblClient", "function", "scoreBblClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.readByID")

	return scoreBbl, err
}

// ReadBySubjectID implements domain.ScoreBblAccessor.
// Return scoreBbl entry from table by SubjectID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client scoreBblClient) ReadBySubjectID(subjId int64) ([]domain.ScoreBbl, error) {
	logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.ReadBySubjectID")

	scoreBbl := []domain.ScoreBbl{}

	err := client.DBClient.DB().Select(&scoreBbl, scoreBblQueryBySubjectID, subjId)

	if err != nil {
		logger.DBLogger.Error("Error w/ scoreBblClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&scoreBbl", &scoreBbl,
			"scoreBblQueryBySubjectID", scoreBblQueryBySubjectID,
			"subjId", subjId), "error", err.Error(), "service", "scoreBblClient", "function", "scoreBblClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.ReadBySubjectID")

	return scoreBbl, err
}

func NewScoreBblClient(msc domain.DBAccessor) domain.ScoreBblAccessor {
	return scoreBblClient{
		DBClient: msc,
	}
}

func (client scoreBblClient) GetTableCount() (int64, error) {
	logger.DBLogger.Info("Start", "service", "scoreBblClient", "function", "scoreBblClient.GetTableCount")

	var count int64

	err := client.DBClient.DB().Get(&count, scoreBblQueryCount)

	if err != nil {
		logger.DBLogger.Error("Error w/ scoreBblClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&count", &count,
			"scoreBblQueryCount", scoreBblQueryCount), "error", err.Error(), "service", "scoreBblClient", "function", "scoreBblClient.GetTableCount")
	}

	logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.GetTableCount")

	return count, err
}

func (client scoreBblClient) GetMaxID() (int64, error) {
	logger.DBLogger.Info("Start", "service", "scoreBblClient", "function", "scoreBblClient.GetMaxID")

	var id int64

	err := client.DBClient.DB().Get(&id, scoreBblQueryMaxID)

	if err != nil {
		logger.DBLogger.Error("Error w/ scoreBblClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&id", &id,
			"scoreBblQueryMaxID", scoreBblQueryMaxID), "error", err.Error(), "service", "scoreBblClient", "function", "scoreBblClient.GetMaxID")
	}

	logger.DBLogger.Info("Done", "service", "scoreBblClient", "function", "scoreBblClient.GetMaxID")

	return id, err
}
