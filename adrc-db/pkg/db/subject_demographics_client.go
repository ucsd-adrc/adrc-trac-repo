package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const subjectDemographicsSelectClause = `
SELECT
	id,
	dob,
	dod,
	CASE
        WHEN dod IS NOT NULL THEN EXTRACT(YEAR FROM AGE(dod, dob))
        ELSE EXTRACT(YEAR FROM AGE(dob))
    END 			AS age,
	demographic_sex_at_birth,
	demographic_gender,
	demographic_gender_other,
	demographic_marital_status_combo,
	demographic_handedness,
	subject_occupation,
	veteran,
	demographic_race,
	demographic_race_additional,
	hispanic,
	demographic_country_origin,
	education_level,
	education_highest,
	demographic_language_1,
	demographic_language_1_degree,
	demographic_language_2,
	demographic_language_2_degree,
	demographic_language_3,
	demographic_language_3_degree,
	demographic_language_testing,
	demographic_language_caregiver,
	subject_contact_type,
	agreements_last_reviewed
`

var subjectDemographicsQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", subjectDemographicsSelectClause, subjectTablename, orderClause)
var subjectDemographicsQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, subjectTablename)
var subjectDemographicsQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, subjectTablename)

type subjectDemographicsClient struct {
	DBClient domain.DBAccessor
}

// ReadByID implements domain.SubjectDecomgraphicsAccessor.
// Return subjectDemographics entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client subjectDemographicsClient) ReadByID(id int64) ([]domain.SubjectDemographics, error) {
	logger.DBLogger.Info("Start", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.ReadByID")

	demographics := []domain.SubjectDemographics{}

	err := client.DBClient.DB().Select(&demographics, subjectDemographicsQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on subjectDemographicsClient.DBClient.DB().Select()", slog.Group(
			"params",
			"demographics", &demographics,
			"subjectDemographicsQueryByID", subjectDemographicsQueryByID,
			"id", id), "error", err.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.ReadByID")

	return demographics, err
}

func NewSubjectDemographicsClient(msc domain.DBAccessor) domain.SubjectDemographicsAccessor {
	return subjectDemographicsClient{
		DBClient: msc,
	}
}

func (client subjectDemographicsClient) GetTableCount() (int64, error) {
	logger.DBLogger.Info("Start", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.GetTableCount")

	var count int64

	err := client.DBClient.DB().Get(&count, subjectDemographicsQueryCount)

	if err != nil {
		logger.DBLogger.Error("Error on subjectDemographicsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"count", &count,
			"subjectDemographicsQueryCount", subjectDemographicsQueryCount), "error", err.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.GetTableCount")
	}

	logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.GetTableCount")

	return count, err
}

func (client subjectDemographicsClient) GetMaxID() (int64, error) {
	logger.DBLogger.Info("Start", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.GetMaxID")

	var id int64

	err := client.DBClient.DB().Get(&id, subjectDemographicsQueryMaxID)

	if err != nil {
		logger.DBLogger.Error("Error on subjectDemographicsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"id", &id,
			"subjectDemographicsQueryMaxID", subjectDemographicsQueryMaxID), "error", err.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.GetMaxID")
	}

	logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.GetMaxID")

	return id, err
}

// readByID utility function for Update function.
// Return SubjectDemographics entry from table by ID.
func (s subjectDemographicsClient) readByID(id int64) (domain.SubjectDemographics, error) {
	logger.DBLogger.Info("Start", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.readByID")

	subjectDemographics := domain.SubjectDemographics{}

	err := s.DBClient.DB().Get(&subjectDemographics, subjectDemographicsQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on subjectDemographicsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"subjectDemographics", &subjectDemographics,
			"subjectDemographicsQueryByID", subjectDemographicsQueryByID,
			"id", id), "error", err.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.readByID")

	return subjectDemographics, err
}

func (client subjectDemographicsClient) Update(id int64, subjectDemographics domain.SubjectDemographics, fields []string) (domain.SubjectDemographics, error) {
	logger.DBLogger.Info("Start", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Update")

	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Update")

		return client.readByID(id)
	}

	query := CreateUpdateQuery(subjectTablename, subjectDemographics, fields)
	tx := client.DBClient.DB().MustBegin()

	emptySubjectDemographics := domain.SubjectDemographics{}

	subjectDemographics.ID = id
	if _, err := tx.NamedExec(query, subjectDemographics); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on recruitmentInfo! Unable to rollback", "error", rollbackErr.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Update")
			logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Update")

			return emptySubjectDemographics, fmt.Errorf("UPDATE critical error on recruitmentInfo! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", subjectTablename), "error", err.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Update")

		return emptySubjectDemographics, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", subjectTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on recruitmentInfo! Unable to complete transactions", "error", commitErr.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Update")

		return emptySubjectDemographics, fmt.Errorf("UPDATE failure on recruitmentInfo! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Update")

	return client.readByID(id)
}

// Create implements domain.SubjectDemographicsAccessor.
// Return ID of SubjectDemographics inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client subjectDemographicsClient) Create(subjectDemographics domain.SubjectDemographics) (int64, error) {
	logger.DBLogger.Info("Start", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")

	var id int64
	tx := client.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, subjectDemographics)
	if err != nil {
		logger.DBLogger.Error("Error on GenerateInsertStatements", "error", err.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")
		logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")

		return -1, fmt.Errorf("subjectDemographicsClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, subjectDemographics); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				logger.DBLogger.Error("Executing INSERT critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")
				logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")

				return -1, fmt.Errorf("subjectDemographicsClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			logger.DBLogger.Error("Executing INSERT error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")
			logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")

			return -1, fmt.Errorf("subjectDemographicsClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}
	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("Commit transaction error", "error", commitErr.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")
		logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")

		return -1, fmt.Errorf("subjectDemographicsClient.Create commit transaction error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.Create")

	return id, nil
}

// Need to test
// DeleteByID implements domain.SubjectDemographicsAccessor.
// DeleteByID entry from SubjectDemographics table by ID.
// Return error if deletion is unsuccessful.
func (client subjectDemographicsClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, subjectTablename)

	if err != nil {
		logger.DBLogger.Error("Error on subjectDemographicsClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"subjectTablename", subjectTablename), "error", err.Error(), "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectDemographicsClient", "function", "subjectDemographicsClient.DeleteByID")

	return err
}
