package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const visitsTablename = `tbl_subject_visit`
const visitsSelectClause = `
SELECT
    id,
    create_date,
    create_by,
    COALESCE(subject_id, 0)                 AS subject_id,
    COALESCE(yr_in_study, 0)                AS yr_in_study,
    COALESCE(uds_yr, 0)                     AS uds_yr,
    exam_date,
    COALESCE(visit_coordinator, 0)          AS visit_coordinator,
    neuro_date,
    COALESCE(visit_md, 0)                   AS visit_md,
    psych_date,
    COALESCE(visit_psychometrist, 0)        AS visit_psychometrist,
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
var visitsfullQueryBySubjectID = `
SELECT
    id,
    create_date,
    create_by,
    COALESCE(subject_id, 0)                 AS subject_id,
    COALESCE(yr_in_study, 0)                AS yr_in_study,
    COALESCE(uds_yr, 0)                     AS uds_yr,
    exam_date,
    COALESCE(visit_coordinator, 0)          AS visit_coordinator,
    neuro_date,
    COALESCE(visit_md, 0)                   AS visit_md,
    psych_date,
    COALESCE(visit_psychometrist, 0)        AS visit_psychometrist,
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
FROM 		tbl_subject_visit
WHERE       subject_id = $1
ORDER BY    id
`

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

// Create implements domain.MedRecordAccessor.
func (client visitsClient) Create(domain.Visits) (int64, error) {
	panic("unimplemented")
}

// Delete implements domain.MedRecordAccessor.
func (client visitsClient) Delete(id int64) error {
	panic("unimplemented")
}

// ReadBySubjectID implements domain.VisitsAccessor.
// Return Visits entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client visitsClient) ReadBySubjectID(subjId int64) ([]domain.Visits, error) {
	records := []domain.Visits{}

	err := client.DBClient.DB().Select(&records, visitsfullQueryBySubjectID, subjId)

	return records, err
}

func NewVisitsClient(msc domain.DBAccessor) domain.VisitsAccessor {
	return visitsClient{
		DBClient: msc,
	}
}

func (client visitsClient) GetTableCount() (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, visitsQueryCount)

	return count, err
}

func (client visitsClient) GetMaxID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, visitsQueryMaxID)

	return id, err
}
