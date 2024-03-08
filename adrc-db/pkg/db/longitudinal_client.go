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
    A.visit_notes,
    A.informant,
    A.dual_language_testing_required,
    A.ftd_forms,
    A.dlb_forms
FROM
    %s AS A LEFT JOIN
    %s AS B ON A.id = B.subject_id
WHERE
    A.id = $1 AND
    B.protocol_id = 55
%s`, subjectTablename, subjectReferredTablename, orderClause)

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
