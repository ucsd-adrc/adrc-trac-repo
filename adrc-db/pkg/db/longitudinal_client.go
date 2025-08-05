package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const subjectVisits = "tbl_visits"

var longitudinalQueryBySubjectID = fmt.Sprintf(`
WITH C AS (
	SELECT
		exam_date,
		subject_id,
		uds_yr,
		ROW_NUMBER() OVER (PARTITION BY subject_id ORDER BY uds_yr ASC, yr_in_study ASC ) AS row_num_uds_yr_inc,
		ROW_NUMBER() OVER (PARTITION BY subject_id ORDER BY 
						   CASE WHEN yr_in_study IS NOT NULL 
						   THEN uds_yr END DESC NULLS LAST, yr_in_study DESC NULLS LAST) AS row_num_uds_yr_desc
	FROM
		adrc.tbl_visits
	WHERE
        uds_yr IS NOT NULL AND exam_date IS NOT NULL
), 
D AS (
	SELECT A.id, 
	MIN(C_filtered.uds_yr) AS first_uds_yr, 
	MIN(CASE WHEN C_filtered.row_num_uds_yr_inc = 1 THEN C_filtered.exam_date END) as uds_enrollment_date, 
	MAX(C_filtered.uds_yr) AS last_uds_yr,
	MIN(CASE WHEN C_filtered.row_num_uds_yr_desc = 1 THEN C_filtered.exam_date END) AS uds_last_visit_date
	FROM adrc.tbl_subject AS A
	LEFT JOIN (
		SELECT subject_id, uds_yr, exam_date, row_num_uds_yr_inc, row_num_uds_yr_desc
		FROM C
		WHERE row_num_uds_yr_inc = 1 OR row_num_uds_yr_desc = 1
	) AS C_filtered
	ON A.id = C_filtered.subject_id
	GROUP BY A.id
), 
E AS (
	SELECT *, 
	-- When last visit date is more than 6 months away from the last target date, should be ERR and the last_visit_date should be moved down -> makes the next target scheduling be the anniversary date + row date moved to
	CASE WHEN MAKE_DATE(EXTRACT(YEAR FROM uds_last_visit_date)::INT, EXTRACT(MONTH FROM uds_enrollment_date)::INT, EXTRACT(DAY FROM uds_enrollment_date)::INT) < uds_last_visit_date - INTERVAL '6 months'
	THEN MAKE_DATE(EXTRACT(YEAR FROM uds_enrollment_date)::INT + D.last_uds_yr, EXTRACT(MONTH FROM uds_enrollment_date)::INT, EXTRACT(DAY FROM uds_enrollment_date)::INT)
	-- Otherwise last visit is greater than next anniversary date and date is within 6 months so we make the target date next year
	ELSE MAKE_DATE(EXTRACT(YEAR FROM uds_last_visit_date)::INT + 1, EXTRACT(MONTH FROM uds_enrollment_date)::INT, EXTRACT(DAY FROM uds_enrollment_date)::INT)
	END AS next_target_anniversary_date
	FROM D
), 
F AS (
	SELECT *, (DATE_PART('year', next_target_anniversary_date::date) - DATE_PART('year', uds_last_visit_date::date)) * 12 + 
	(DATE_PART('month', next_target_anniversary_date::date) - DATE_PART('month', uds_last_visit_date::date)) as months_diff
	FROM E
)
SELECT
    A.id,
    A.demographic_consent_version,
    A.demographic_consent_version_date,
    A.demographic_procedure_agree_consent_autopsy_signed,
	A.demographic_procedure_agree_consent_autopsy_signed_date,
    A.demographic_procedure_agree_consent_imaging_signed,
    A.demographic_procedure_agree_lumbar_puncture_signed,
    A.wants_diagnosis,
    A.wants_neuropsych,
	A.wants_biomarker,
    A.feedback_to,
    A.feedback_by_email,
    A.release_records_signed,
    A.release_records_clinician,
	A.status_change_date,
	A.changed_uds_status,
    A.subject_status_adrc_xfer,
		A.subject_status_adrc_xfer_direction,
    A.subject_status_adrc_xfer_name,
	A.scheduling_notes,
    A.visit_notes,
    A.informant,
    A.dual_language_testing_required,
    A.ftd_forms,
    A.dlb_forms,
	A.downs_module_needed,
	F.uds_enrollment_date,
	F.uds_last_visit_date,
	CASE 
	WHEN F.months_diff IS NOT NULL AND months_diff < 10 THEN F.uds_last_visit_date + INTERVAL '10 months' 
	WHEN F.months_diff IS NOT NULL AND months_diff > 14 THEN F.uds_last_visit_date + INTERVAL '14 months' 
	ELSE MAKE_DATE(EXTRACT(YEAR FROM F.uds_last_visit_date)::INT + 1, EXTRACT(MONTH FROM F.uds_enrollment_date)::INT, EXTRACT(DAY FROM F.uds_enrollment_date)::INT) 
	END AS uds_next_date
FROM
    %s AS A
LEFT JOIN 
	F ON A.id = F.id
WHERE
    A.id = $1
%s`, subjectTablename, orderClause)

var longitudinalQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, subjectTablename)

var longitudinalQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, subjectTablename)

type longitudinalClient struct {
	DBClient domain.DBAccessor
}

// ReadBySubjectID implements domain.LongitudinalAccessor.
// Return Longitudinal entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client longitudinalClient) ReadBySubjectID(id int64) ([]domain.Longitudinal, error) {
	logger.DBLogger.Info("Start", "service", "longitudinalClient", "function", "longitudinalClient.ReadBySubjectID")

	longitudinals := []domain.Longitudinal{}

	err := client.DBClient.DB().Select(&longitudinals, longitudinalQueryBySubjectID, id)

	if err != nil {
		logger.DBLogger.Error("Error on longitudinalClient.DBClient.DB().Select()", slog.Group(
			"params",
			"longitudinals", &longitudinals,
			"longitudinalQueryBySubjectID", longitudinalQueryBySubjectID,
			"id", id), "error", err.Error(), "service", "longitudinalClient", "function", "longitudinalClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.ReadBySubjectID")

	return longitudinals, err
}

func NewLongitudinalClient(msc domain.DBAccessor) domain.LongitudinalAccessor {
	return longitudinalClient{
		DBClient: msc,
	}
}

func (client longitudinalClient) GetTableCount() (int64, error) {
	logger.DBLogger.Info("Start", "service", "longitudinalClient", "function", "longitudinalClient.GetTableCount")

	var count int64

	err := client.DBClient.DB().Get(&count, longitudinalQueryCount)

	if err != nil {
		logger.DBLogger.Error("Error on longitudinalClient.DBClient.DB().Get()", slog.Group(
			"params",
			"count", &count,
			"longitudinalQueryCount", longitudinalQueryCount), "error", err.Error(), "service", "longitudinalClient", "function", "longitudinalClient.GetTableCount")
	}

	logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.GetTableCount")

	return count, err
}

func (client longitudinalClient) GetMaxID() (int64, error) {
	logger.DBLogger.Info("Start", "service", "longitudinalClient", "function", "longitudinalClient.GetMaxID")

	var id int64

	err := client.DBClient.DB().Get(&id, longitudinalQueryMaxID)

	if err != nil {
		logger.DBLogger.Error("Error on longitudinalClient.DBClient.DB().Get()", slog.Group(
			"params",
			"id", &id,
			"longitudinalQueryMaxID", longitudinalQueryMaxID), "error", err.Error(), "service", "longitudinalClient", "function", "longitudinalClient.GetMaxID")
	}

	logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.GetMaxID")

	return id, err
}

func (client longitudinalClient) readByID(id int64) (domain.Longitudinal, error) {
	logger.DBLogger.Info("Start", "service", "longitudinalClient", "function", "longitudinalClient.readByID")

	longitudinal := domain.Longitudinal{}

	err := client.DBClient.DB().Get(&longitudinal, longitudinalQueryBySubjectID, id)

	if err != nil {
		logger.DBLogger.Error("Error on longitudinalClient.DBClient.DB().Get()", slog.Group(
			"params",
			"longitudinal", &longitudinal,
			"longitudinalQueryBySubjectID", longitudinalQueryBySubjectID,
			"id", id), "error", err.Error(), "service", "longitudinalClient", "function", "longitudinalClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.readByID")

	return longitudinal, err
}

func (client longitudinalClient) Update(id int64, longitudinal domain.Longitudinal, fields []string) (domain.Longitudinal, error) {
	logger.DBLogger.Info("Start", "service", "longitudinalClient", "function", "longitudinalClient.Update")

	emptyLongitudinal := domain.Longitudinal{}
	oldLongitudinal, err := client.readByID(id)
	if err != nil {
		logger.DBLogger.Error(fmt.Sprintf("Error on longitudinalClient.readByID(), Issue looking up by id [%d] ", id), slog.Group(
			"params",
			"id", id), "error", err.Error(), "service", "longitudinalClient", "function", "longitudinalClient.Update")
		logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.Update")
		return emptyLongitudinal, fmt.Errorf("longitudinalClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.Update")

		return oldLongitudinal, err
	}

	tx := client.DBClient.DB().MustBegin()
	updateStmts, err := GenerateUpdateStatements(*tx, longitudinal, fields, map[string][]string{
		subjectTablename: {"id", "id"},
	})

	longitudinal.ID = id
	if err != nil {
		logger.DBLogger.Error("Error on GenerateUpdateStatements", "error", err.Error(), "service", "longitudinalClient", "function", "longitudinalClient.Update")
		logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.Update")

		return emptyLongitudinal, fmt.Errorf("longitudinalClient.Update GenerateUpdateStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(longitudinal); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				logger.DBLogger.Error("executing UPDATE critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "longitudinalClient", "function", "longitudinalClient.Update")
				logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.Update")
				return emptyLongitudinal, fmt.Errorf("longitudinalClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			logger.DBLogger.Error("executing UPDATE error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "longitudinalClient", "function", "longitudinalClient.Update")
			logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.Update")
			return emptyLongitudinal, fmt.Errorf("longitudinalClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on longitudinal! Unable to complete transactions", "error", commitErr.Error(), "service", "longitudinalClient", "function", "longitudinalClient.Update")
		logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.Update")
		return emptyLongitudinal, fmt.Errorf("UPDATE failure on longitudinal! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.Update")
	return client.readByID(id)
}

// Create implements domain.LongitudinalAccessor.
// Return ID of Longitudinal inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client longitudinalClient) Create(longitudinal domain.Longitudinal) (int64, error) {
	logger.DBLogger.Info("Start", "service", "longitudinalClient", "function", "longitudinalClient.Create")

	tx := client.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, longitudinal, map[string][][]string{
		subjectTablename: {{"id", "id"}},
	}, false)
	if err != nil {
		logger.DBLogger.Error("Error on ProcessMultiTableInsert", "error", err.Error(), "service", "longitudinalClient", "function", "longitudinalClient.Create")
		logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.Create")
		return -1, fmt.Errorf("longitudinalClient.Create: %s", err)
	}

	logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.Create")
	return newIDMap[subjectTablename], nil
}

// DeleteByID implements domain.LongitudinalAccessor.
// DeleteByID entry from Longitudinal table by ID.
// Return error if deletion is unsuccessful.
func (client longitudinalClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "longitudinalClient", "function", "longitudinalClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, subjectTablename)

	if err != nil {
		logger.DBLogger.Error("Error on longitudinalClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"subjectTablename", subjectTablename), "error", err.Error(), "service", "longitudinalClient", "function", "longitudinalClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "longitudinalClient", "function", "longitudinalClient.DeleteByID")

	return err
}
