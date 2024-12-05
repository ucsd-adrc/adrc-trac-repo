package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const medrecordTablename = `tbl_recruitment_med_record`

var medrecordQuerySelectClause = fmt.Sprintf(`
SELECT
    A.id,
    A.create_date,
    A.create_by,
    A.subject_id,
    COALESCE(A.staff_id, 0)         AS staff_id,
    A.request_date                  AS request_date,
    A.response_date                 AS response_date,
    COALESCE(A.request_note, '')    AS request_note,
    COALESCE(B.first_name, '')      AS first_name,
    COALESCE(B.middle_name, '')     AS middle_name,
    COALESCE(B.last_name, '')       AS last_name,
    COALESCE(B.credentials, '')     AS credentials,
    COALESCE(B.organization, '')    AS organization,
    COALESCE(B.department, '')      AS department,
    COALESCE(B.tel_primary, '')     AS tel_primary,
    COALESCE(B.fax_primary, '')     AS fax_primary
FROM        %s  AS A
LEFT JOIN	%s  AS B ON A.staff_id=B.id
`, medrecordTablename, staffTablename)

var medrecordQueryBySubjectID = fmt.Sprintf(`
%s
WHERE       subject_id = $1
ORDER BY    A.id
`, medrecordQuerySelectClause)

var medrecordQueryByID = fmt.Sprintf(`
%s
WHERE       A.id = $1
ORDER BY    A.id
`, medrecordQuerySelectClause)

type medrecordClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.MedRecordAccessor.
func (client medrecordClient) Create(medRecord domain.MedRecord) (domain.MedRecord, error) {
	logger.DBLogger.Info("Start", "service", "medredcordClient", "function", "medrecordClient.Create")

	emptyMedRecord := domain.MedRecord{}

	tx := client.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, medRecord, map[string][][]string{
		staffTablename:     {{"id", "staff_id"}},
		medrecordTablename: {{"id", "id"}},
	}, false)
	if err != nil {
		logger.DBLogger.Error("Error on ProcessMultiTableInsert", "error", err.Error(), "service", "medredcordClient", "function", "medrecordClient.Create")
		logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.Create")
		return emptyMedRecord, fmt.Errorf("medrecordClient.Create: %s", err)
	}

	id := newIDMap[medrecordTablename]

	logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.Create")
	return client.readByID(id)
}

// Delete implements domain.MedRecordAccessor.
func (client medrecordClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "medrecordClient", "function", "medrecordClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, medrecordTablename)

	if err != nil {
		logger.DBLogger.Error("Error on medrecordClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"medrecordTablename", medrecordTablename), "error", err.Error(), "service", "medrecordClient", "function", "medrecordClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "medrecordClient", "function", "medrecordClient.DeleteByID")

	return err
	// return client.DBClient.DeleteByID(id, medrecordTablename)
}

// ReadBySubjectID implements domain.MedRecordAccessor.
// Return MedRecord entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client medrecordClient) ReadBySubjectID(subjId int64) ([]domain.MedRecord, error) {
	logger.DBLogger.Info("Start", "service", "medredcordClient", "function", "medrecordClient.ReadBySubjectID")

	records := []domain.MedRecord{}

	err := client.DBClient.DB().Select(&records, medrecordQueryBySubjectID, subjId)

	if err != nil {
		logger.DBLogger.Error("Error on medrecordClient.DBClient.DB.Select()", slog.Group(
			"params",
			"&records", &records,
			"medrecordQueryBySubjectID", medrecordQueryBySubjectID,
			"subjId", subjId), "error", err.Error(), "service", "medredcordClient", "function", "medrecordClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.ReadBySubjectID")

	return records, err
}

func NewMedRecordClient(msc domain.DBAccessor) domain.MedRecordAccessor {
	return medrecordClient{
		DBClient: msc,
	}
}

func (client medrecordClient) readByID(id int64) (domain.MedRecord, error) {
	logger.DBLogger.Info("Start", "service", "medredcordClient", "function", "medrecordClient.readByID")

	medRecord := domain.MedRecord{}

	err := client.DBClient.DB().Get(&medRecord, medrecordQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on medrecordClient.DBClient.DB.Get()", slog.Group(
			"params",
			"&medRecord", &medRecord,
			"medrecordQueryByID", medrecordQueryByID,
			"id", id), "error", err.Error(), "service", "medredcordClient", "function", "medrecordClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.readByID")

	return medRecord, err
}

func (client medrecordClient) Update(id int64, medRecord domain.MedRecord, fields []string) (domain.MedRecord, error) {
	logger.DBLogger.Info("Start", "service", "medredcordClient", "function", "medrecordClient.Update")

	emptyMedRecord := domain.MedRecord{}
	oldMedRecord, err := client.readByID(id)
	if err != nil {
		logger.DBLogger.Error(fmt.Sprintf("Error on medrecordClient.readByID(), Issue looking up by id [%d] ", id), slog.Group(
			"params",
			"id", id), "error", err.Error(), "service", "medredcordClient", "function", "medrecordClient.Update")
		logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.Update")
		return emptyMedRecord, fmt.Errorf("medrecordClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.Update")

		return oldMedRecord, err
	}

	tx := client.DBClient.DB().MustBegin()

	updateStmts, err := GenerateUpdateStatements(*tx, medRecord, fields, map[string][]string{
		staffTablename:     {"id", "staff_id"},
		medrecordTablename: {"id", "id"},
	})

	medRecord.ID = id
	medRecord.SubjectID = oldMedRecord.SubjectID
	medRecord.StaffID = oldMedRecord.StaffID
	if err != nil {
		logger.DBLogger.Error("Error on GenerateUpdateStatements", "error", err.Error(), "service", "medredcordClient", "function", "medrecordClient.Update")
		logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.Update")
		// TODO: GenerateUpdateStatements not GenerateInsertStatements
		return emptyMedRecord, fmt.Errorf("medrecordClient.Update GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(medRecord); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				logger.DBLogger.Error("executing UPDATE critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "medredcordClient", "function", "medrecordClient.Update")
				logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.Update")
				return emptyMedRecord, fmt.Errorf("medrecordClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			logger.DBLogger.Error("executing UPDATE error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "medredcordClient", "function", "medrecordClient.Update")
			logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.Update")
			return emptyMedRecord, fmt.Errorf("medrecordClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on medRecord! Unable to complete transactions", "error", commitErr.Error(), "service", "medredcordClient", "function", "medrecordClient.Update")
		logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.Update")
		return emptyMedRecord, fmt.Errorf("UPDATE failure on medRecord! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "medredcordClient", "function", "medrecordClient.Update")

	return client.readByID(id)
}
