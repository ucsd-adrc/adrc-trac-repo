package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectVisits = "tbl_visits"

var longitudinalQueryBySubjectID = fmt.Sprintf(`
WITH C AS (
	SELECT
		exam_date,
		subject_id,
		uds_yr,
		ROW_NUMBER() OVER (PARTITION BY subject_id ORDER BY uds_yr ASC, exam_date ASC ) AS row_num_uds_yr_inc,
		ROW_NUMBER() OVER (PARTITION BY subject_id ORDER BY uds_yr DESC NULLS LAST, exam_date DESC NULLS LAST) AS row_num_uds_yr_desc
	FROM
		adrc.tbl_visits
	WHERE
        uds_yr IS NOT NULL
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
    A.demographic_procedure_agree_consent_imaging_signed,
    A.demographic_procedure_agree_lumbar_puncture_signed,
    A.wants_diagnosis,
    A.wants_neuropsych,
    A.feedback_to,
    A.feedback_by_email,
    A.release_records_signed,
    A.release_records_physician,
    B.subject_referred_status_reason,
    B.subject_referred_status_date,
    A.subject_status_adrc_xfer,
    A.subject_status_adrc_xfer_name,
	A.scheduling_notes,
    A.visit_notes,
    A.informant,
    A.dual_language_testing_required,
    A.ftd_forms,
    A.dlb_forms,
	A.downs_module_needed,
	A.another_affiliated_center,
	A.transferred_to_and_from,
	F.uds_enrollment_date,
	F.uds_last_visit_date,
	CASE 
	WHEN F.months_diff IS NOT NULL AND months_diff < 10 THEN F.uds_last_visit_date + INTERVAL '10 months' 
	WHEN F.months_diff IS NOT NULL AND months_diff > 14 THEN F.uds_last_visit_date + INTERVAL '14 months' 
	-- When there only exists an enrollment date but no last visit, make the next date the anniversary date closest from today
	WHEN F.uds_enrollment_date IS NOT NULL AND F.uds_last_visit_date IS NULL THEN 
		CASE 
			WHEN EXTRACT(MONTH FROM now())::INT > EXTRACT(MONTH FROM F.uds_enrollment_date)::INT 
			THEN F.uds_enrollment_date + (INTERVAL '1 year' * (EXTRACT(YEAR FROM now())::INT - EXTRACT(YEAR FROM F.uds_enrollment_date)::INT + 1))
			WHEN EXTRACT(MONTH FROM now())::INT < EXTRACT(MONTH FROM F.uds_enrollment_date)::INT 
			THEN F.uds_enrollment_date + (INTERVAL '1 year' * (EXTRACT(YEAR FROM now())::INT - EXTRACT(YEAR FROM F.uds_enrollment_date)::INT))
			WHEN EXTRACT(DAY FROM now())::INT < EXTRACT(DAY FROM F.uds_enrollment_date)::INT 
			THEN F.uds_enrollment_date + (INTERVAL '1 year' * (EXTRACT(YEAR FROM now())::INT - EXTRACT(YEAR FROM F.uds_enrollment_date)::INT))
			ELSE F.uds_enrollment_date + (INTERVAL '1 year' * (EXTRACT(YEAR FROM now())::INT - EXTRACT(YEAR FROM F.uds_enrollment_date)::INT + 1))
			END
	ELSE MAKE_DATE(EXTRACT(YEAR FROM F.uds_last_visit_date)::INT + 1, EXTRACT(MONTH FROM F.uds_enrollment_date)::INT, EXTRACT(DAY FROM F.uds_enrollment_date)::INT) 
	END AS uds_next_date
FROM
    %s AS A 
LEFT JOIN
    %s AS B ON A.id = B.subject_id
LEFT JOIN 
	F ON A.id = F.id
WHERE
	A.id = $1 AND
	(B.subject_id IS NULL OR B.protocol_id = 55)
%s`, subjectTablename, subjectReferredTablename, orderClause)

var longitudinalQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, subjectTablename)

var longitudinalQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, subjectTablename)

var longitudinalDelQuery = fmt.Sprintf(`
SELECT id
FROM %s
WHERE
		subject_id = $1 AND
		protocol_id = 55
`, subjectReferredTablename)

type longitudinalClient struct {
	DBClient domain.DBAccessor
}

// ReadBySubjectID implements domain.LongitudinalAccessor.
// Return Longitudinal entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client longitudinalClient) ReadBySubjectID(id int64) ([]domain.Longitudinal, error) {
	longitudinals := []domain.Longitudinal{}

	err := client.DBClient.DB().Select(&longitudinals, longitudinalQueryBySubjectID, id)

	return longitudinals, err
}

func NewLongitudinalClient(msc domain.DBAccessor) domain.LongitudinalAccessor {
	return longitudinalClient{
		DBClient: msc,
	}
}

func (client longitudinalClient) GetTableCount() (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, longitudinalQueryCount)

	return count, err
}

func (client longitudinalClient) GetMaxID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, longitudinalQueryMaxID)

	return id, err
}

func (client longitudinalClient) readByID(id int64) (domain.Longitudinal, error) {
	longitudinal := domain.Longitudinal{}

	err := client.DBClient.DB().Get(&longitudinal, longitudinalQueryBySubjectID, id)

	return longitudinal, err
}

func (client longitudinalClient) Update(id int64, longitudinal domain.Longitudinal, fields []string) (domain.Longitudinal, error) {
	emptyLongitudinal := domain.Longitudinal{}
	oldLongitudinal, err := client.readByID(id)
	if err != nil {
		return emptyLongitudinal, fmt.Errorf("longitudinalClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		return oldLongitudinal, err
	}

	tx := client.DBClient.DB().MustBegin()
	updateStmts, err := GenerateUpdateStatements(*tx, longitudinal, fields, map[string][]string{
		subjectTablename:         {"id", "id"},
		subjectReferredTablename: {"subject_id", "id"},
	})

	longitudinal.ID = id
	if err != nil {
		return emptyLongitudinal, fmt.Errorf("longitudinalClient.Update GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(longitudinal); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return emptyLongitudinal, fmt.Errorf("longitudinalClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return emptyLongitudinal, fmt.Errorf("longitudinalClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyLongitudinal, fmt.Errorf("UPDATE failure on longitudinal! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id)
}

// Create implements domain.LongitudinalAccessor.
// Return ID of Longitudinal inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client longitudinalClient) Create(longitudinal domain.Longitudinal) (int64, error) {
	tx := client.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, longitudinal, map[string][][]string{
		subjectTablename:         {{"id", "id"}},
		subjectReferredTablename: {{"subject_id", "id"}},
	}, true)
	if err != nil {
		return -1, fmt.Errorf("longitudinalClient.Create: %s", err)
	}

	return newIDMap[subjectReferredTablename], nil
}

// DeleteByID implements domain.LongitudinalAccessor.
// DeleteByID entry from Longitudinal table by ID.
// Return error if deletion is unsuccessful.
func (client longitudinalClient) DeleteByID(id int64) error {
	return client.DBClient.DeleteByID(id, subjectReferredTablename)
}

func (client longitudinalClient) DeleteBySubjectID(subjID int64) error {
	var id int64

	err := client.DBClient.DB().Get(&id, longitudinalDelQuery, subjID)
	if err != nil {
		return fmt.Errorf("longitudinalClient issue looking up tbl_referred by subject id: %s", err)
	}

	return client.DBClient.DeleteByID(id, subjectReferredTablename)
}
