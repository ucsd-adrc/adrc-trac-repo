package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const communicationsLogTablename = `tbl_communications_log`

var communicationsLogSelectClause = fmt.Sprintf(`
SELECT
	A.id,
	A.protocol_id,
	A.subject_id,
	contact_date_and_time,
	documented_by,
	contacted_by,
	method_of_contact,
	contact_type,
	spoke_to,
	regarding,
	outcome,
	comments,
	B.subject_referred_status_combo AS protocol_status
FROM %s A
LEFT JOIN %s B 
	ON A.protocol_id = B.protocol_id 
	AND A.subject_id = B.subject_id
`, communicationsLogTablename, subjectReferredTablename)

var communicationsLogQueryByID = fmt.Sprintf("%s\nWHERE A.id = $1\n%s", communicationsLogSelectClause, orderClause)
var communicationsLogQueryBySubjectID = fmt.Sprintf("%s\nWHERE A.subject_id = $1\n%s", communicationsLogSelectClause, orderClause)

type communicationsLogClient struct {
	DBClient domain.DBAccessor
}

// ReadBySubjectID implements domain.CommunicationsLogAccessor.
// Return CommunicationsLog entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client communicationsLogClient) ReadBySubjectID(id int64) ([]domain.CommunicationsLog, error) {
	logger.DBLogger.Info("Start", "service", "communicationsLogClient", "function", "communicationsLogClient.ReadBySubjectID")

	communicationsLog := []domain.CommunicationsLog{}

	err := client.DBClient.DB().Select(&communicationsLog, communicationsLogQueryBySubjectID, id)

	if err != nil {
		logger.DBLogger.Error("Error on communicationsLogClient.DBClient.DB().Select()", slog.Group(
			"params",
			"communicationsLog", &communicationsLog,
			"communicationsLogQueryBySubjectID", communicationsLogQueryBySubjectID,
			"id", id), "error", err.Error(), "service", "communicationsLogClient", "function", "communicationsLogClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.ReadBySubjectID")

	return communicationsLog, err
}

func NewCommunicationsLogClient(msc domain.DBAccessor) domain.CommunicationsLogAccessor {
	return communicationsLogClient{
		DBClient: msc,
	}
}

func (client communicationsLogClient) readByID(id int64) (domain.CommunicationsLog, error) {
	logger.DBLogger.Info("Start", "service", "communicationsLogClient", "function", "communicationsLogClient.readByID")

	communicationsLog := domain.CommunicationsLog{}

	err := client.DBClient.DB().Get(&communicationsLog, communicationsLogQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on communicationsLogClient.DBClient.DB().Get()", slog.Group(
			"params",
			"communicationsLog", &communicationsLog,
			"communicationsLogQueryByID", communicationsLogQueryByID,
			"id", id), "error", err.Error(), "service", "communicationsLogClient", "function", "communicationsLogClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.readByID")

	return communicationsLog, err
}

func (client communicationsLogClient) Update(id int64, communicationsLog domain.CommunicationsLog, fields []string) (domain.CommunicationsLog, error) {
	logger.DBLogger.Info("Start", "service", "communicationsLogClient", "function", "communicationsLogClient.Update")

	emptyCommunicationsLog := domain.CommunicationsLog{}
	oldCommunicationsLog, err := client.readByID(id)
	if err != nil {
		logger.DBLogger.Error(fmt.Sprintf("Error on communicationsLogClient.readByID(), Issue looking up by id [%d] ", id), slog.Group(
			"params",
			"id", id), "error", err.Error(), "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
		logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.Update")

		return emptyCommunicationsLog, fmt.Errorf("communicationsLogClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
		return oldCommunicationsLog, err
	}

	tx := client.DBClient.DB().MustBegin()
	updateStmts, err := GenerateUpdateStatements(*tx, communicationsLog, fields, map[string][]string{
		communicationsLogTablename: {"id", "id"},
	})

	communicationsLog.ID = id
	if err != nil {
		logger.DBLogger.Error("Error on GenerateUpdateStatements", "error", err.Error(), "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
		logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.Update")

		return emptyCommunicationsLog, fmt.Errorf("communicationsLogClient.Update GenerateUpdateStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(communicationsLog); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				logger.DBLogger.Error("executing UPDATE critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
				logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
				return emptyCommunicationsLog, fmt.Errorf("communicationsLogClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			logger.DBLogger.Error("executing UPDATE error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
			logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
			return emptyCommunicationsLog, fmt.Errorf("communicationsLogClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on communicationsLog! Unable to complete transactions", "error", commitErr.Error(), "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
		logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
		return emptyCommunicationsLog, fmt.Errorf("UPDATE failure on communicationsLog! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.Update")

	return client.readByID(id)
}

// Create implements domain.CommunicationsLogAccessor.
// Return ID of CommunicationsLog inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client communicationsLogClient) Create(communicationsLog domain.CommunicationsLog) (domain.CommunicationsLog, error) {
	logger.DBLogger.Info("Start", "service", "communicationsLogClient", "function", "communicationsLogClient.Create")

	emptyCommunicationsLog := domain.CommunicationsLog{}

	tx := client.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, communicationsLog, map[string][][]string{
		communicationsLogTablename: {{"id", "id"}},
	}, false)
	if err != nil {
		logger.DBLogger.Error("Error on ProcessMultiTableInsert", "error", err.Error(), "service", "communicationsLogClient", "function", "communicationsLogClient.Create")
		logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.Update")
		return emptyCommunicationsLog, fmt.Errorf("communicationsLogClient.Create: %s", err)
	}

	id := newIDMap[communicationsLogTablename]

	logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.Create")
	return client.readByID(id)
}

// DeleteByID implements domain.CommunicationsLogAccessor.
// DeleteByID entry from CommunicationsLog table by ID.
// Return error if deletion is unsuccessful.
func (client communicationsLogClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "communicationsLogClient", "function", "communicationsLogClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, communicationsLogTablename)

	if err != nil {
		logger.DBLogger.Error("Error on communicationsLogClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"communicationsLogTablename", communicationsLogTablename), "error", err.Error(), "service", "communicationsLogClient", "function", "communicationsLogClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "communicationsLogClient", "function", "communicationsLogClient.DeleteByID")

	return err
}
