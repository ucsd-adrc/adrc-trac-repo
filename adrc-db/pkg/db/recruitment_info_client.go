package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const recruitmentInfoTablename = `tbl_recruitment`

const recruitmentInfoSelectClause = `
SELECT
    id                                              AS id,
	create_date                                     AS create_date,
	create_by                                       AS create_by,
    subject_id                                      AS subject_id,
		COALESCE(referral_source_combo, '')							AS referral_source_combo,
    COALESCE(referral_is_nonprof_combo, '')         AS referral_is_nonprof_combo,
    COALESCE(facilitating_program_combo, '')        AS facilitating_program_combo,
    initial_contact_date                            AS initial_contact_date,
		referring_clinician_name                        AS referring_clinician_name,
    COALESCE(referral_comments, '')                 AS referral_comments,
    COALESCE(comments, '')                          AS comments,
    med_record_packet_mailed_date_1                 AS med_record_packet_mailed_date_1,
    med_record_packet_mailed_date_2                 AS med_record_packet_mailed_date_2,
    med_record_signed_auth_receive_date             AS med_record_signed_auth_receive_date,
    med_record_permission_receive_date              AS med_record_permission_receive_date,
    med_record_enrollment_status_send_date          AS med_record_enrollment_status_send_date`
const recruitmentInfoOrderByClause = `ORDER BY id`

var recruitmentInfoQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", recruitmentInfoSelectClause, recruitmentInfoTablename, recruitmentInfoOrderByClause)
var recruitmentInfoQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", recruitmentInfoSelectClause, recruitmentInfoTablename, recruitmentInfoOrderByClause)
var recruitmentInfoQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", recruitmentInfoSelectClause, recruitmentInfoTablename, recruitmentInfoOrderByClause)
var recruitmentInfoQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", recruitmentInfoSelectClause, recruitmentInfoTablename, recruitmentInfoOrderByClause)
var recruitmentInfoQueryCount = fmt.Sprintf(`
SELECT count(id)
  FROM %s
`, recruitmentInfoTablename)

type recruitmentInfoClient struct {
	DBClient domain.DBAccessor
}

func NewRecruitmentInfoClient(msc domain.DBAccessor) domain.RecruitmentInfoAccessor {
	return recruitmentInfoClient{
		DBClient: msc,
	}
}

// Create implements domain.RecruitmentInfoAccessor.
// Return ID of RecruitmentInfo inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (s recruitmentInfoClient) Create(recruitmentInfo domain.RecruitmentInfo) (int64, error) {
	logger.DBLogger.Info("Start", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

	var id int64
	tx := s.DBClient.DB().MustBegin()

	query := CreateInsertQuery(recruitmentInfoTablename, recruitmentInfo)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		logger.DBLogger.Error("Error on PrepareNamed", slog.Group(
			"params",
			"query", query), "error", err.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

		logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

		return -1, fmt.Errorf("recruitmentInfoClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, recruitmentInfo); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("Executing INSERT critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

			logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

			return -1, fmt.Errorf("recruitmentInfoClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		logger.DBLogger.Error("Executing INSERT error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

		logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

		return -1, fmt.Errorf("recruitmentInfoClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("Commit transaction error", "error", commitErr.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

		logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

		return -1, fmt.Errorf("recruitmentInfoClient.Create commit transaction error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Create")

	return id, nil
}

// Need to test
// DeleteByID implements domain.RecruitmentInfoAccessor.
// DeleteByID entry from recruitmentInfo table by ID.
// Return error if deletion is unsuccessful.
func (s recruitmentInfoClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.DeleteByID")

	err := s.DBClient.DeleteByID(id, recruitmentInfoTablename)

	if err != nil {
		logger.DBLogger.Error("Error on recruitmentInfoClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"recruitmentInfoTablename", recruitmentInfoTablename), "error", err.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.DeleteByID")

	return err
	// return s.DBClient.DeleteByID(id, recruitmentInfoTablename)
}

// DeleteAll implements domain.RecruitmentInfoAccessor.
// Delete all rows from recruitmentInfo table
// Return error if TRUNCATE operation is unsuccessful.
func (s recruitmentInfoClient) DeleteAll() error {
	logger.DBLogger.Info("Start", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.DeleteAll")

	err := s.DBClient.DeleteAll(recruitmentInfoTablename)

	if err != nil {
		logger.DBLogger.Error("Error on recruitmentInfoClient.DBClient.DeleteAll()", slog.Group(
			"params",
			"recruitmentInfoTablename", recruitmentInfoTablename), "error", err.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.DeleteAll")
	}

	logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.DeleteAll")

	return err
	// return s.DBClient.DeleteAll(recruitmentInfoTablename)
}

// ReadBySubjectID implements domain.RecruitmentInfoAccessor.
// Return RecruitmentInfo entry from table by SubjectID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (s recruitmentInfoClient) ReadBySubjectID(subjId int64) ([]domain.RecruitmentInfo, error) {
	logger.DBLogger.Info("Start", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.ReadBySubjectID")

	recruitmentInfo := domain.RecruitmentInfo{}

	err := s.DBClient.DB().Get(&recruitmentInfo, recruitmentInfoQueryBySubjectID, subjId)

	if err != nil {
		logger.DBLogger.Error("Error on recruitmentInfoClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&recruitmentInfo", &recruitmentInfo,
			"recruitmentInfoQueryBySubjectID", recruitmentInfoQueryBySubjectID,
			"subjId", subjId), "error", err.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.ReadBySubjectID")

	return []domain.RecruitmentInfo{recruitmentInfo}, err
}

// readByID utility function for Update function.
// Return RecruitmentInfo entry from table by ID.
func (s recruitmentInfoClient) readByID(id int64) (domain.RecruitmentInfo, error) {
	logger.DBLogger.Info("Start", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.readByID")

	recruitmentInfo := domain.RecruitmentInfo{}

	err := s.DBClient.DB().Get(&recruitmentInfo, recruitmentInfoQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on recruitmentInfoClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&recruitmentInfo", &recruitmentInfo,
			"recruitmentInfoQueryByID", recruitmentInfoQueryByID,
			"id", id), "error", err.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.readByID")

	return recruitmentInfo, err
}

// Update implements domain.RecruitmentInfoAccessor.
// Return modified entry for RecruitmentInfo entry updated in table.
// Return error upon encountering any failure in query.
func (s recruitmentInfoClient) Update(id int64, recruitmentInfo domain.RecruitmentInfo, fields []string) (domain.RecruitmentInfo, error) {
	logger.DBLogger.Info("Start", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Update")

	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Update")

		return s.readByID(id)
	}

	query := CreateUpdateQuery(recruitmentInfoTablename, recruitmentInfo, fields)
	tx := s.DBClient.DB().MustBegin()

	emptyRecruitmentInfo := domain.RecruitmentInfo{}

	recruitmentInfo.ID = id
	if _, err := tx.NamedExec(query, recruitmentInfo); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on recruitmentInfo! Unable to rollback", "error", rollbackErr.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Update")
			logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Update")

			return emptyRecruitmentInfo, fmt.Errorf("UPDATE critical error on recruitmentInfo! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", recruitmentInfoTablename), "error", err.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Update")
		logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Update")

		return emptyRecruitmentInfo, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", recruitmentInfoTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on recruitmentInfo! Unable to complete transactions", "error", commitErr.Error(), "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Update")
		logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Update")

		return emptyRecruitmentInfo, fmt.Errorf("UPDATE failure on recruitmentInfo! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "recruitmentInfoClient", "function", "recruitmentInfoClient.Update")

	return s.readByID(id)
}
