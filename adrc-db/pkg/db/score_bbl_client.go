package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const scoreBblTablename = `tbl_score_bbl`
const scoreBblSelectClause = `
SELECT
    id,
    create_date,
    create_by,
    subject_id,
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

var scoreBblQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", visitsSelectClause, visitsTablename, orderClause)

var scoreBblQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, scoreBblTablename)

var scoreBblQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, scoreBblTablename)

type scoreBblClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.MedRecordAccessor.
func (client scoreBblClient) Create(domain.ScoreBbl) (int64, error) {
	panic("unimplemented")
}

// Delete implements domain.MedRecordAccessor.
func (client scoreBblClient) Delete(id int64) error {
	panic("unimplemented")
}

// ReadBySubjectID implements domain.ScoreBblAccessor.
// Return scoreBbl entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client scoreBblClient) ReadBySubjectID(subjId int64) ([]domain.ScoreBbl, error) {
	scoreBbl := []domain.ScoreBbl{}

	err := client.DBClient.DB().Select(&scoreBbl, scoreBblQueryBySubjectID, subjId)

	return scoreBbl, err
}

func NewScoreBblClient(msc domain.DBAccessor) domain.ScoreBblAccessor {
	return scoreBblClient{
		DBClient: msc,
	}
}

func (client scoreBblClient) GetTableCount() (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, scoreBblQueryCount)

	return count, err
}

func (client scoreBblClient) GetMaxID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, scoreBblQueryMaxID)

	return id, err
}
