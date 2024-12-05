package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const protocolTablename = `tbl_protocol`
const protocolSelectClause = `
SELECT
	id,
	create_date,
	create_by,
	(
		SELECT CONCAT(last_name, ', ', first_name, ' ', middle_name, ' ', credentials)
		FROM tbl_staff
		WHERE id = tbl_protocol.primary_contact_staff_id
	) AS primary_contact_staff,
	(
		SELECT CONCAT(last_name, ', ', first_name, ' ', middle_name, ' ', credentials)
		FROM tbl_staff
		WHERE id = tbl_protocol.primary_investigator_id
	) AS primary_investigator,
	(
		SELECT CONCAT(last_name, ', ', first_name, ' ', middle_name, ' ', credentials)
		FROM tbl_staff
		WHERE id = tbl_protocol.secondary_investigator_id
	) AS secondary_investigator,
	status_combo,
	title,
	abbreviation
`

var protocolQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", protocolSelectClause, protocolTablename, orderClause)
var protocolQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", protocolSelectClause, protocolTablename, orderClause)
var protocolQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", protocolSelectClause, protocolTablename, orderClause)
var protocolQueryCount = fmt.Sprintf(`
SELECT count(id)
  FROM %s
`, protocolTablename)

type protocolClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.ProtocolAccessor.
// Return ID of Protocol inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client protocolClient) Create(protocol domain.Protocol) (int, error) {
	logger.DBLogger.Info("Start", "service", "protocolClient", "function", "protocolClient.Create")
	var id int
	tx := client.DBClient.DB().MustBegin()

	query := CreateInsertQuery(protocolTablename, protocol)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		logger.DBLogger.Error("Error on PrepareNamed", slog.Group(
			"params",
			"query", query), "error", err.Error(), "service", "protocolClient", "function", "protocolClient.Create")
		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Create")
		return -1, fmt.Errorf("protocolClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, protocol); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("CREATE critical error on protocol! Unable to rollback", "error", rollbackErr.Error(), "service", "protocolClient", "function", "protocolClient.Create")
			logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Create")
			return -1, fmt.Errorf("CREATE critical error on protocol! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", protocolTablename), "error", err.Error(), "service", "protocolClient", "function", "protocolClient.Create")
		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Create")
		return -1, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", protocolTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("CREATE failure on protocol! Unable to complete transactions", "error", commitErr.Error(), "service", "protocolClient", "function", "protocolClient.Create")
		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Create")
		return -1, fmt.Errorf("CREATE failure on protocol! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Create")
	return id, nil
}

// DeleteByID implements domain.ProtocolAccessor.
// DeleteByID Protocol entry from table by ID.
// Return error if deletion is unsuccessful.
func (client protocolClient) DeleteByID(id int) error {
	logger.DBLogger.Info("Start", "service", "protocolClient", "function", "protocolClient.DeleteByID")

	err := client.DBClient.DeleteByID(int64(id), protocolTablename)

	if err != nil {
		logger.DBLogger.Error("Error on protocolClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"int64(id)", int64(id),
			"protocolTablename", protocolTablename), "error", err.Error(), "service", "protocolClient", "function", "protocolClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.DeleteByID")

	return err
	// return client.DBClient.DeleteByID(int64(id), protocolTablename)
}

// ReadByID implements domain.ProtocolAccessor.
// Return Protocol entry from table by ID.
// Return error if query is unsuccessful.
func (client protocolClient) ReadByID(id int) (domain.Protocol, error) {
	logger.DBLogger.Info("Start", "service", "protocolClient", "function", "protocolClient.ReadByID")

	protocol := domain.Protocol{}

	err := client.DBClient.DB().Get(&protocol, protocolQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on protocolClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&protocol", &protocol,
			"protocolQueryByID", protocolQueryByID,
			"id", id), "error", err.Error(), "service", "protocolClient", "function", "protocolClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.ReadByID")

	return protocol, err
}

// ReadRange implements domain.ProtocolAccessor.
// Return a range of Protocol entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned protocol as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (client protocolClient) ReadRange(offset int, limit int) ([]domain.Protocol, int, error) {
	logger.DBLogger.Info("Start", "service", "protocolClient", "function", "protocolClient.ReadRange")

	protocols := []domain.Protocol{}
	var count int

	if err := client.DBClient.DB().Get(&count, protocolQueryCount); err != nil {
		logger.DBLogger.Error("Error on protocolClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&count", &count,
			"protocolQueryCount", protocolQueryCount), "error", err.Error(), "service", "protocolClient", "function", "protocolClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.ReadRange")
		return protocols, count, err
	}

	if limit == 0 {
		protocols, err := client.ReadAll()
		if err != nil {
			logger.DBLogger.Error("Error on protocolClient.ReadAll()", "error", err.Error(), "service", "protocolClient", "function", "protocolClient.ReadRange")
			logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.ReadRange")
			return protocols, count, err
		}

		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.ReadRange")

		return protocols, count, nil
	}

	if err := client.DBClient.DB().Select(&protocols, protocolQueryLimit, offset, limit); err != nil {
		logger.DBLogger.Error("Error on protocolClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&protocols", &protocols,
			"protocolQueryLimit", protocolQueryLimit,
			"offset", offset,
			"limit", limit), "error", err.Error(), "service", "protocolClient", "function", "protocolClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.ReadRange")
		return make([]domain.Protocol, 0), count, err
	}

	logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.ReadRange")
	return protocols, count, nil
}

// ReadAll implements domain.ProtocolAccessor.
// Return list of all Protocols currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (client protocolClient) ReadAll() ([]domain.Protocol, error) {
	logger.DBLogger.Info("Start", "service", "protocolClient", "function", "protocolClient.ReadAll")
	protocols := []domain.Protocol{}

	if err := client.DBClient.DB().Select(&protocols, protocolQueryAll); err != nil {
		logger.DBLogger.Error("Error on protocolClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&protocols", &protocols,
			"protocolQueryAll", protocolQueryAll), "error", err.Error(), "service", "protocolClient", "function", "protocolClient.ReadAll")

		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.ReadAll")

		return make([]domain.Protocol, 0), err
	}

	logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.ReadAll")
	return protocols, nil
}

// Update implements domain.ProtocolAccessor.
// Return modified entry for Protocol entry updated in table.
// Return error upon encountering any failure in the query.
func (client protocolClient) Update(id int, protocol domain.Protocol, fields []string) (domain.Protocol, error) {
	logger.DBLogger.Info("Start", "service", "protocolClient", "function", "protocolClient.Update")

	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Update")

		return client.ReadByID(id)
	}

	query := CreateUpdateQuery(protocolTablename, protocol, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyProtocol := domain.Protocol{}

	protocol.ID = id
	if _, err := tx.NamedExec(query, protocol); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on protocol! Unable to rollback", "error", rollbackErr.Error(), "service", "protocolClient", "function", "protocolClient.Update")

			logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Update")

			return emptyProtocol, fmt.Errorf("UPDATE critical error on protocol! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", protocolTablename), "error", err.Error(), "service", "protocolClient", "function", "protocolClient.Update")

		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Update")

		return emptyProtocol, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", protocolTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on protocol! Unable to complete transactions", "error", commitErr.Error(), "service", "protocolClient", "function", "protocolClient.Update")

		logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Update")

		return emptyProtocol, fmt.Errorf("UPDATE failure on protocol! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "protocolClient", "function", "protocolClient.Update")

	return client.ReadByID(protocol.ID)
}

func NewProtocolClient(msc domain.DBAccessor) domain.ProtocolAccessor {
	return protocolClient{
		DBClient: msc,
	}
}
