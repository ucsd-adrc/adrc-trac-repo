package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

var longitudinalQueryBySubjectID = fmt.Sprintf(`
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
    A.anniversary_mo,
    A.anniversary_day,
    A.anniversary_yr,
    A.next_appointment_mo,
    A.next_appointment_yr,
    B.subject_referred_status_combo,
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
		A.downs_module_needed
FROM
    %s AS A LEFT JOIN
    %s AS B ON A.id = B.subject_id
WHERE
    A.id = $1 AND
		B.protocol_id = 55
%s`, subjectTablename, subjectReferredTablename, orderClause)

var longitudinalGetQueryBySubjectID = fmt.Sprintf(`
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
    A.anniversary_mo,
    A.anniversary_day,
    A.anniversary_yr,
    A.next_appointment_mo,
    A.next_appointment_yr,
		(SELECT subject_referred_status_combo FROM adrc.tbl_subject_referred AS B WHERE B.subject_id = A.id AND B.protocol_id = 55) AS subject_referred_status_combo,
		(SELECT subject_referred_status_reason FROM adrc.tbl_subject_referred AS B WHERE B.subject_id = A.id AND B.protocol_id = 55) AS subject_referred_status_reason,
		(SELECT subject_referred_status_date FROM adrc.tbl_subject_referred AS B WHERE B.subject_id = A.id AND B.protocol_id = 55) AS subject_referred_status_date,
    A.subject_status_adrc_xfer,
    A.subject_status_adrc_xfer_name,
		A.scheduling_notes,
    A.visit_notes,
    A.informant,
    A.dual_language_testing_required,
    A.ftd_forms,
    A.dlb_forms,
		A.downs_module_needed
FROM
    %s AS A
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

	err := client.DBClient.DB().Select(&longitudinals, longitudinalGetQueryBySubjectID, id)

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
