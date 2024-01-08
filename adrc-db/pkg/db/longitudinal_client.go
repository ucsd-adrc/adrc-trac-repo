package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const longitudinalTablename = `tbl_longitudinal`
const longitudinalSelectClause = `
SELECT
    id,
    create_date,
    create_by,
    COALESCE(anniversary_mo, '')                                        AS anniversary_mo,
    COALESCE(anniversary_day, '')                                       AS anniversary_day,
    COALESCE(anniversary_yr, '')                                        AS anniversary_yr,
    COALESCE(next_appointment_mo, '')                                   AS next_appointment_mo,
    COALESCE(next_appointment_yr, '')                                   AS next_appointment_yr,
    visit_notes,
    COALESCE(ftd_forms, '')                                             AS ftd_forms,
    COALESCE(dlb_forms, '')                                             AS dlb_forms,
    informant,
    dual_language_testing_required
    COALESCE(demographic_procedure_agree_consent_autopsy_signed, '')    AS demographic_procedure_agree_consent_autopsy_signed,
    COALESCE(demographic_procedure_agree_consent_imaging_signed, '')    AS demographic_procedure_agree_consent_imaging_signed,
    COALESCE(demographic_procedure_agree_lumbar_puncture_signed, '')    AS demographic_procedure_agree_lumbar_puncture_signed,
    COALESCE(demographic_consent_version, '')                           AS demographic_consent_version,
    demographic_consent_version_date,
    COALESCE(wants_diagnosis, '')                                       AS wants_diagnosis,
    COALESCE(wants_neuropsych, '')                                      AS wants_neuropsych,
    COALESCE(feedback_to, '')                                           AS feedback_to,
    COALESCE(feedback_by_email, '')                                     AS feedback_by_email,
    COALESCE(release_records_signed, '')                                AS release_records_signed,
    COALESCE(release_records_physician, '')                             AS release_records_physician,
    subject_status_adrc_xfer,
    COALESCE(subject_status_adrc_xfer_name, '')                         AS subject_status_adrc_xfer_name
`

var longitudinalQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", longitudinalSelectClause, longitudinalTablename, orderClause)
var longitudinalfullQueryBySubjectID = `
SELECT
    id,
    create_date,
    create_by,
    COALESCE(anniversary_mo, '')                                        AS anniversary_mo,
    COALESCE(anniversary_day, '')                                       AS anniversary_day,
    COALESCE(anniversary_yr, '')                                        AS anniversary_yr,
    COALESCE(next_appointment_mo, '')                                   AS next_appointment_mo,
    COALESCE(next_appointment_yr, '')                                   AS next_appointment_yr,
    visit_notes,
    COALESCE(ftd_forms, '')                                             AS ftd_forms,
    COALESCE(dlb_forms, '')                                             AS dlb_forms,
    informant,
    dual_language_testing_required,
    COALESCE(demographic_procedure_agree_consent_autopsy_signed, '')    AS demographic_procedure_agree_consent_autopsy_signed,
    COALESCE(demographic_procedure_agree_consent_imaging_signed, '')    AS demographic_procedure_agree_consent_imaging_signed,
    COALESCE(demographic_procedure_agree_lumbar_puncture_signed, '')    AS demographic_procedure_agree_lumbar_puncture_signed,
    COALESCE(demographic_consent_version, '')                           AS demographic_consent_version,
    demographic_consent_version_date,
    COALESCE(wants_diagnosis, '')                                       AS wants_diagnosis,
    COALESCE(wants_neuropsych, '')                                      AS wants_neuropsych,
    COALESCE(feedback_to, '')                                           AS feedback_to,
    COALESCE(feedback_by_email, '')                                     AS feedback_by_email,
    COALESCE(release_records_signed, '')                                AS release_records_signed,
    COALESCE(release_records_physician, '')                             AS release_records_physician,
    subject_status_adrc_xfer,
    COALESCE(subject_status_adrc_xfer_name, '')                         AS subject_status_adrc_xfer_name
FROM 		tbl_longitudinal
WHERE       subject_id = $1
ORDER BY    id
`

var longitudinalQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, longitudinalTablename)

var longitudinalQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, longitudinalTablename)

type longitudinalClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.LongitudinalAccessor.
func (client longitudinalClient) Create(domain.Longitudinal) (int64, error) {
	panic("unimplemented")
}

// Delete implements domain.LongitudinalAccessor.
func (client longitudinalClient) Delete(id int64) error {
	panic("unimplemented")
}

// ReadBySubjectID implements domain.LongitudinalAccessor.
// Return Longitudinal entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client longitudinalClient) ReadBySubjectID(subjId int64) ([]domain.Longitudinal, error) {
	longitudinals := []domain.Longitudinal{}

	err := client.DBClient.DB().Select(&longitudinals, longitudinalfullQueryBySubjectID, subjId)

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
