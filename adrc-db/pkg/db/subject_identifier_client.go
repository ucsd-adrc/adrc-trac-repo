package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

var subjectIdentifierQueryCurrBySubjectID = fmt.Sprintf(`
SELECT
	id,
	adrc_long_id,
	(SELECT last_value FROM seq_non_hispanic_adrc_long_id) AS non_hispanic_adrc_long_id,
	(SELECT last_value FROM seq_hispanic_adrc_long_id) AS hispanic_adrc_long_id,
	(SELECT last_value FROM seq_young_onset_adrc_long_id) AS young_onset_adrc_long_id,
	(SELECT last_value FROM seq_down_syndrome_adrc_long_id) AS down_syndrome_adrc_long_id,
	(SELECT last_value FROM seq_autopsy_only_adrc_long_id) AS autopsy_only_adrc_long_id,
	(SELECT EXISTS (SELECT 1 FROM tbl_subject_referred B WHERE B.subject_id = A.id AND B.protocol_id = 55 AND B.subject_referred_status_combo='ENROLLED/CONSENTED')) AS is_enrolled
FROM %s A
WHERE id = $1
%s
`, subjectTablename, orderClause)

type subjectIdentifierClient struct {
	DBClient domain.DBAccessor
}

func NewSubjectIdentifierClient(msc domain.DBAccessor) domain.SubjectIdentifierAccessor {
	return subjectIdentifierClient{
		DBClient: msc,
	}
}

// ReadBySubjectID implements domain.SubjectIdentifierAccessor.
// Return subjectIdentifier entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client subjectIdentifierClient) ReadBySubjectID(subjId int64) ([]domain.SubjectIdentifier, error) {
	logger.DBLogger.Info("Start", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.ReadBySubjectID")

	subjectIdentifier := []domain.SubjectIdentifier{}

	err := client.DBClient.DB().Select(&subjectIdentifier, subjectIdentifierQueryCurrBySubjectID, subjId)

	if err != nil {
		logger.DBLogger.Error("Error on subjectIdentifierClient.DBClient.DB().Select()", slog.Group(
			"params",
			"subjectIdentifier", &subjectIdentifier,
			"subjectIdentifierQueryCurrBySubjectID", subjectIdentifierQueryCurrBySubjectID,
			"subjId", subjId), "error", err.Error(), "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.ReadBySubjectID")

	return subjectIdentifier, err
}

func (client subjectIdentifierClient) readBySubjectID(subjId int64) (domain.SubjectIdentifier, error) {
	logger.DBLogger.Info("Start", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.readBySubjectID")

	subjectIdentifier := domain.SubjectIdentifier{}

	err := client.DBClient.DB().Get(&subjectIdentifier, subjectIdentifierQueryCurrBySubjectID, subjId)

	if err != nil {
		logger.DBLogger.Error("Error on subjectIdentifierClient.DBClient.DB().Get()", slog.Group(
			"params",
			"subjectIdentifier", &subjectIdentifier,
			"subjectIdentifierQueryCurrBySubjectID", subjectIdentifierQueryCurrBySubjectID,
			"subjId", subjId), "error", err.Error(), "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.readBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.readBySubjectID")

	return subjectIdentifier, err
}

func (client subjectIdentifierClient) Update(subjId int64, seq string) (domain.SubjectIdentifier, error) {
	logger.DBLogger.Info("Start", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")

	emptySubjectIdentifier := domain.SubjectIdentifier{}
	oldSubjectIdentifier, err := client.readBySubjectID(subjId)
	if err != nil {
		logger.DBLogger.Error(fmt.Sprintf("Error on subjectIdentifierClient.readBySubjectID(), issue looking up by id [%d]", subjId), slog.Group(
			"params",
			"subjId", subjId), "error", err.Error(), "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")

		return emptySubjectIdentifier, fmt.Errorf("subjectIdentifierClient.Update issue looking up by id [%d] %s", subjId, err)
	}

	tx := client.DBClient.DB().MustBegin()
	query := fmt.Sprintf(`UPDATE %s SET adrc_long_id=nextval('%s') WHERE id=:id`, subjectTablename, seq)
	namedStmt, err := tx.PrepareNamed(query)

	if err != nil {
		logger.DBLogger.Error("Error on PrepareNamed", slog.Group(
			"params",
			"query", query), "error", err.Error(), "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")

		return emptySubjectIdentifier, fmt.Errorf("subjectIdentifierClient.Update UpdateStatement error: %s", err)
	}

	if _, err := namedStmt.Exec(oldSubjectIdentifier); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("Executing UPDATE critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")
			logger.DBLogger.Info("Done", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")

			return emptySubjectIdentifier, fmt.Errorf("subjectIdentifierClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		logger.DBLogger.Error("Executing UPDATE error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")

		return emptySubjectIdentifier, fmt.Errorf("subjectIdentifierClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on subjectIdentifier! Unable to complete transactions", "error", commitErr.Error(), "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")

		return emptySubjectIdentifier, fmt.Errorf("UPDATE failure on subjectIdentifier! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "subjectIdentifierClient", "function", "subjectIdentifierClient.Update")

	return client.readBySubjectID(subjId)
}
