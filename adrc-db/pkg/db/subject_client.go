package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const subjectTablename = `tbl_subject`
const recruitmentTableName = `tbl_recruitment`

const subjectSelectClause = `
	SELECT
		id,
		create_date,
		create_by,
		first_name,
		middle_name,
		last_name,
		(
			SELECT subject_referred_status_combo
			FROM adrc.tbl_subject_referred AS B
			WHERE A.id = B.subject_id AND B.protocol_id = 346
		) AS registry_status,
		(
			SELECT subject_referred_status_combo
			FROM adrc.tbl_subject_referred AS B
			WHERE A.id = B.subject_id AND B.protocol_id = 55
		) AS long_status,
		(
			SELECT subject_referred_status_date
			FROM adrc.tbl_subject_referred AS B
			WHERE A.id = B.subject_id AND B.protocol_id = 346
		) AS registry_date,
		(
			SELECT subject_referred_status_date
			FROM adrc.tbl_subject_referred AS B
			WHERE A.id = B.subject_id AND B.protocol_id = 55
		) AS long_date,
		(
			SELECT id
			FROM adrc.tbl_subject_referred AS B
			WHERE A.id = B.subject_id AND B.protocol_id = 346
		) AS registry_id,
		(
			SELECT id
			FROM adrc.tbl_subject_referred AS B
			WHERE A.id = B.subject_id AND B.protocol_id = 55
		) AS long_id,

		COALESCE(adrc_long_id, 0) as adrc_long_id,
		initials,
		(
			SELECT CONCAT(first_name, ' ', middle_name, ' ', last_name) AS informant_name
			FROM adrc.tbl_subject_contacts AS B
			WHERE A.id = B.subject_id AND contact_type = 'Informant'
		)`
const subjectOrderByClause = `order by id`

var subjectQueryAll = fmt.Sprintf("%s\nFROM %s AS A \n%s", subjectSelectClause, subjectTablename, subjectOrderByClause)
var subjectQueryByID = fmt.Sprintf("%s\nFROM %s AS A \nWHERE id = $1\n%s", subjectSelectClause, subjectTablename, subjectOrderByClause)
var subjectQueryLimit = fmt.Sprintf("%s\nFROM %s AS A \nWHERE id > $1\n%s\nLIMIT $2", subjectSelectClause, subjectTablename, subjectOrderByClause)
var subjectQueryCount = fmt.Sprintf(`
SELECT count(id)
  FROM %s
`, subjectTablename)

type subjectClient struct {
	DBClient domain.DBAccessor
}

func NewSubjectClient(msc domain.DBAccessor) domain.SubjectAccessor {
	return subjectClient{
		DBClient: msc,
	}
}

// Create implements domain.SubjectAccessor.
// Return ID of Subject inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (s subjectClient) Create(subject domain.Subject) (int64, error) {
	logger.DBLogger.Info("Start", "service", "subjectClient", "function", "subjectClient.Create")

	var id int64
	tx := s.DBClient.DB().MustBegin()

	query := CreateInsertQuery(subjectTablename, subject)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		logger.DBLogger.Error("Error w/ PrepareNamed", slog.Group(
			"params",
			"query", query), "error", err.Error(), "service", "subjectClient", "function", "subjectClient.Create")
		logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.Create")

		return -1, fmt.Errorf("subjectClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, subject); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("Executing INSERT critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "subjectClient", "function", "subjectClient.Create")
			logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.Create")

			return -1, fmt.Errorf("subjectClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		logger.DBLogger.Error("Executing INSERT error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "subjectClient", "function", "subjectClient.Create")
		logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.Create")

		return -1, fmt.Errorf("subjectClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("Commit transaction error", "error", commitErr.Error(), "service", "subjectClient", "function", "subjectClient.Create")
		logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.Create")

		return -1, fmt.Errorf("subjectClient.Create commit transaction error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.Create")

	return id, nil
}

// Need to test
// DeleteByID implements domain.SubjectAccessor.
// DeleteByID entry from subject table by ID.
// Return error if deletion is unsuccessful.
func (s subjectClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "subjectClient", "function", "subjectClient.DeleteByID")

	err := s.DBClient.DeleteByID(id, subjectTablename)

	if err != nil {
		logger.DBLogger.Error("Error w/ subjectClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"subjectTablename", subjectTablename), "error", err.Error(), "service", "subjectClient", "function", "subjectClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.DeleteByID")

	return err
	// return s.DBClient.DeleteByID(id, subjectTablename)
}

// DeleteAll implements domain.SubjectAccessor.
// Delete all rows from subject table
// Return error if TRUNCATE operation is unsuccessful.
func (s subjectClient) DeleteAll() error {
	logger.DBLogger.Info("Start", "service", "subjectClient", "function", "subjectClient.DeleteAll")

	err := s.DBClient.DeleteAll(subjectTablename)

	if err != nil {
		logger.DBLogger.Error("Error w/ subjectClient.DBClient.DeleteAll()", slog.Group(
			"params",
			"subjectTablename", subjectTablename), "error", err.Error(), "service", "subjectClient", "function", "subjectClient.DeleteAll")
	}

	logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.DeleteAll")

	return err
	// return s.DBClient.DeleteAll(subjectTablename)
}

// ReadAll implements domain.SubjectAccessor.
// Return list of all Subjects currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (s subjectClient) ReadAll() ([]domain.Subject, error) {
	logger.DBLogger.Info("Start", "service", "subjectClient", "function", "subjectClient.ReadAll")

	subjects := []domain.Subject{}

	if err := s.DBClient.DB().Select(&subjects, subjectQueryAll); err != nil {
		logger.DBLogger.Error("Error w/ subjectClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&subjects", &subjects,
			"subjectQueryAll", subjectQueryAll), "error", err.Error(), "service", "subjectClient", "function", "subjectClient.ReadAll")
		logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.ReadAll")

		return make([]domain.Subject, 0), err
	}

	logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.ReadAll")

	return subjects, nil
}

// ReadByID implements domain.SubjectAccessor.
// Return Subject entry from table by ID.
// Return error if query is unsuccessful.
func (s subjectClient) ReadByID(id int64) (domain.Subject, error) {
	logger.DBLogger.Info("Start", "service", "subjectClient", "function", "subjectClient.ReadByID")

	subject := domain.Subject{}

	err := s.DBClient.DB().Get(&subject, subjectQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error w/ subjectClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&subject", &subject,
			"subjectQueryByID", subjectQueryByID,
			"id", id), "error", err.Error(), "service", "subjectClient", "function", "subjectClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.ReadByID")

	return subject, err
}

// ReadRange implements domain.SubjectAccessor.
// Return a range of Subject entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned subject as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (s subjectClient) ReadRange(offset int64, limit int64) ([]domain.Subject, int64, error) {
	logger.DBLogger.Info("Start", "service", "subjectClient", "function", "subjectClient.ReadRange")

	subjects := []domain.Subject{}
	var count int64

	if err := s.DBClient.DB().Get(&count, subjectQueryCount); err != nil {
		logger.DBLogger.Error("Error w/ subjectClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&count", &count,
			"subjectQueryCount", subjectQueryCount), "error", err.Error(), "service", "subjectClient", "function", "subjectClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.ReadRange")

		return subjects, count, err
	}

	if limit == 0 {
		subjects, err := s.ReadAll()
		if err != nil {
			logger.DBLogger.Error("Error w/ subjectClient.ReadAll()", "error", err.Error(), "service", "subjectClient", "function", "subjectClient.ReadRange")
			logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.ReadRange")

			return subjects, count, err
		}
		logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.ReadRange")

		return subjects, count, nil
	}

	if err := s.DBClient.DB().Select(&subjects, subjectQueryLimit, offset, limit); err != nil {
		logger.DBLogger.Error("Error w/ subjectClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&subjects", &subjects,
			"subjectQueryLimit", subjectQueryLimit,
			"offset", offset,
			"limit", limit), "error", err.Error(), "service", "subjectClient", "function", "subjectClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.ReadRange")

		return make([]domain.Subject, 0), count, err
	}

	logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.ReadRange")

	return subjects, count, nil
}

// Update implements domain.SubjectAccessor.
// Return modified entry for Subject entry updated in table.
// Return error upon encountering any failure in query.
func (s subjectClient) Update(id int64, subject domain.Subject, fields []string) (domain.Subject, error) {
	logger.DBLogger.Info("Start", "service", "subjectClient", "function", "subjectClient.Update")

	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.Update")
		return s.ReadByID(id)
	}

	query := CreateUpdateQuery(subjectTablename, subject, fields)
	tx := s.DBClient.DB().MustBegin()

	emptySubject := domain.Subject{}

	subject.ID = id
	if _, err := tx.NamedExec(query, subject); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on subject! Unable to rollback", "error", rollbackErr.Error(), "service", "subjectClient", "function", "subjectClient.Update")

			return emptySubject, fmt.Errorf("UPDATE critical error on subject! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", subjectTablename), "error", err.Error(), "service", "subjectClient", "function", "subjectClient.Update")

		return emptySubject, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", subjectTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on subject! Unable to complete transactions", "error", commitErr.Error(), "service", "subjectClient", "function", "subjectClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.Update")

		return emptySubject, fmt.Errorf("UPDATE failure on subject! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "subjectClient", "function", "subjectClient.Update")

	return s.ReadByID(subject.ID)
}
