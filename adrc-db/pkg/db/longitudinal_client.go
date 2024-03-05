package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const longitudinalSelectClause = `
SELECT
    id,
    demographic_consent_version                           AS demographic_consent_version,
    demographic_consent_version_date,
    demographic_procedure_agree_consent_autopsy_signed    AS demographic_procedure_agree_consent_autopsy_signed,
    demographic_procedure_agree_consent_imaging_signed    AS demographic_procedure_agree_consent_imaging_signed,
    demographic_procedure_agree_lumbar_puncture_signed    AS demographic_procedure_agree_lumbar_puncture_signed,
    wants_diagnosis                                       AS wants_diagnosis,
    wants_neuropsych                                      AS wants_neuropsych,
    feedback_to                                           AS feedback_to,
    feedback_by_email                                     AS feedback_by_email,
    release_records_signed                                AS release_records_signed,
    release_records_physician                             AS release_records_physician,
    anniversary_mo                                        AS anniversary_mo,
    anniversary_day                                       AS anniversary_day,
    anniversary_yr                                        AS anniversary_yr,
    next_appointment_mo                                   AS next_appointment_mo,
    next_appointment_yr                                   AS next_appointment_yr,
    subject_status_adrc_xfer,
    subject_status_adrc_xfer_name                         AS subject_status_adrc_xfer_name,
    visit_notes                                           AS visit_notes,
    informant                                             AS informant,
    dual_language_testing_required,
    ftd_forms                                             AS ftd_forms,
    dlb_forms                                             AS dlb_forms
`

var longitudinalQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", longitudinalSelectClause, subjectTablename, orderClause)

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
	longitudinals := []domain.Longitudinal{}

	err := client.DBClient.DB().Select(&longitudinals, longitudinalQueryByID, id)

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
