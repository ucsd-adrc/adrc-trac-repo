package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const visitsTablename = `tbl_visits`
const visitsSelectClause = `
SELECT
    id,
    create_date,
    create_by,
    subject_id,
    COALESCE(yr_in_study, 0)                AS yr_in_study,
    COALESCE(uds_yr, 0)                     AS uds_yr,
    exam_date,
    COALESCE(visit_coordinator, 0)          AS visit_coordinator,
    coordinator_location,
    neuro_date,
    COALESCE(visit_md, 0)                   AS visit_md,
    md_location,
    psych_date,
    COALESCE(visit_psychometrist, 0)        AS visit_psychometrist,
    psychometrist_location,
    biometrics_date,
    COALESCE(visit_biometrist, 0)           AS visit_biometrist,
    ncrad_date_collected,
    ncrad_date_sent,
    local_lab_date_sent,
    COALESCE(notes, '')                     AS notes,
    COALESCE(diagnosis_call_made, '')       AS diagnosis_call_made,
    COALESCE(diagnosis_call_note, '')       AS diagnosis_call_note,
    COALESCE(diagnosis_letter_sent, '')     AS diagnosis_letter_sent,
    COALESCE(feedback_letter_sent, '')      AS feedback_letter_sent,
    COALESCE(apt_letter_sent, '')           AS apt_letter_sent,
    visit_transportation_provided,
    COALESCE(compensation_made, '')         AS compensation_made,
    COALESCE(compensation_note, '')         AS compensation_note
`

var visitsQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", visitsSelectClause, visitsTablename, orderClause)
var visitsQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", visitsSelectClause, visitsTablename, orderClause)

var visitsQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, visitsTablename)

var visitsQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, visitsTablename)

type visitsClient struct {
	DBClient domain.DBAccessor
}

func (client visitsClient) readByID(id int64) (domain.Visits, error) {
	logger.DBLogger.Info("Start", "service", "visitsClient", "function", "visitsClient.readByID")

	visits := domain.Visits{}

	err := client.DBClient.DB().Get(&visits, visitsQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on visitsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"visits", &visits,
			"visitsQueryByID", visitsQueryByID,
			"id", id), "error", err.Error(), "service", "visitsClient", "function", "visitsClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.readByID")

	return visits, err
}

// Create implements domain.MedRecordAccessor.
func (client visitsClient) Create(visits domain.Visits) (domain.Visits, error) {
	logger.DBLogger.Info("Start", "service", "visitsClient", "function", "visitsClient.Create")

	var id int64
	emptyVisits := domain.Visits{}
	tx := client.DBClient.DB().MustBegin()

	query := CreateInsertQuery(visitsTablename, visits)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		logger.DBLogger.Error("Error on PrepareNamed", slog.Group(
			"params",
			"query", query), "error", err.Error(), "service", "visitsClient", "function", "visitsClient.Create")
		logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Create")

		return emptyVisits, fmt.Errorf("visitsClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, visits); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("Executing INSERT critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "visitsClient", "function", "visitsClient.Create")
			logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Create")

			return emptyVisits, fmt.Errorf("visitsClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		logger.DBLogger.Error("Executing INSERT error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "visitsClient", "function", "visitsClient.Create")
		logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Create")

		return emptyVisits, fmt.Errorf("visitsClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("Commit transaction error", "error", commitErr.Error(), "service", "visitsClient", "function", "visitsClient.Create")
		logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Create")

		return emptyVisits, fmt.Errorf("visitsClient.Create commit transaction error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Create")

	return client.readByID(id)
}

// Delete implements domain.MedRecordAccessor.
func (client visitsClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "visitsClient", "function", "visitsClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, visitsTablename)

	if err != nil {
		logger.DBLogger.Error("Error on visitsClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"visitsTablename", visitsTablename), "error", err.Error(), "service", "visitsClient", "function", "visitsClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.DeleteByID")

	return err
}

func (client visitsClient) Update(id int64, visits domain.Visits, fields []string) (domain.Visits, error) {

	logger.DBLogger.Info("Start", "service", "visitsClient", "function", "visitsClient.Update")

	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Update")

		return client.readByID(id)
	}

	query := CreateUpdateQuery(visitsTablename, visits, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyVisits := domain.Visits{}

	visits.ID = id
	if _, err := tx.NamedExec(query, visits); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on visits! Unable to rollback", "error", rollbackErr.Error(), "service", "visitsClient", "function", "visitsClient.Update")
			logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Update")

			return emptyVisits, fmt.Errorf("UPDATE critical error on visits! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", visitsTablename), "error", err.Error(), "service", "visitsClient", "function", "visitsClient.Update")
		logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Update")

		return emptyVisits, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", visitsTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on visits! Unable to complete transactions", "error", commitErr.Error(), "service", "visitsClient", "function", "visitsClient.Update")
		logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Update")

		return emptyVisits, fmt.Errorf("UPDATE failure on visits! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.Update")

	return client.readByID(id)
}

// ReadBySubjectID implements domain.VisitsAccessor.
// Return Visits entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client visitsClient) ReadBySubjectID(subjId int64) ([]domain.Visits, error) {
	logger.DBLogger.Info("Start", "service", "visitsClient", "function", "visitsClient.ReadBySubjectID")

	visits := []domain.Visits{}

	err := client.DBClient.DB().Select(&visits, visitsQueryBySubjectID, subjId)

	if err != nil {
		logger.DBLogger.Error("Error on visitsClient.DBClient.DB().Select()", slog.Group(
			"params",
			"visits", &visits,
			"visitsQueryBySubjectID", visitsQueryBySubjectID,
			"subjId", subjId), "error", err.Error(), "service", "visitsClient", "function", "visitsClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.ReadBySubjectID")

	return visits, err
}

func NewVisitsClient(msc domain.DBAccessor) domain.VisitsAccessor {
	return visitsClient{
		DBClient: msc,
	}
}

func (client visitsClient) GetTableCount() (int64, error) {
	logger.DBLogger.Info("Start", "service", "visitsClient", "function", "visitsClient.GetTableCount")

	var count int64

	err := client.DBClient.DB().Get(&count, visitsQueryCount)

	if err != nil {
		logger.DBLogger.Error("Error on visitsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"count", &count,
			"visitsQueryCount", visitsQueryCount), "error", err.Error(), "service", "visitsClient", "function", "visitsClient.GetTableCount")
	}

	logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.GetTableCount")

	return count, err
}

func (client visitsClient) GetMaxID() (int64, error) {
	logger.DBLogger.Info("Start", "service", "visitsClient", "function", "visitsClient.GetMaxID")

	var id int64

	err := client.DBClient.DB().Get(&id, visitsQueryMaxID)

	if err != nil {
		logger.DBLogger.Error("Error on visitsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"id", &id,
			"visitsQueryMaxID", visitsQueryMaxID), "error", err.Error(), "service", "visitsClient", "function", "visitsClient.GetMaxID")
	}

	logger.DBLogger.Info("Done", "service", "visitsClient", "function", "visitsClient.GetMaxID")

	return id, err
}
