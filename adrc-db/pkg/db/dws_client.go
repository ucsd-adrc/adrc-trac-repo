package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

var dwsQueryByID = fmt.Sprintf(`
SELECT
    tbl_subject.id,
    tbl_subject.initials,
    tbl_subject.dob,
    tbl_subject.dod,
    (tbl_subject.dod - tbl_subject.dob) / 365 AS age,
    tbl_visits.yr_in_study AS yr_in_study,
    tbl_visits.exam_date AS exam_date,
    tbl_visits.psych_date AS last_psych_date,
    COALESCE(tbl_subject.last_dx, tbl_subject_screen.contact_dx) AS last_diagnosis,
    tbl_subject.subject_status AS status,
    tbl_subject.subject_status_description AS status_description,
    tbl_visits.visit_coordinator AS coordinator,
    tbl_recruitment.referral_source_combo AS recruitment_referral,
    tbl_subject.demographic_procedure_agree_consent_imaging AS agree_to_mri,
    tbl_subject_lab_mri.scanned_date AS last_mri,
    tbl_subject.demographic_procedure_agree_consent_imaging_con AS contra_mri,
    tbl_subject.demographic_procedure_agree_lumbar_puncture AS agree_to_lp,
    tbl_subject_lab_lp.extracted_date AS last_lp,
    tbl_subject.demographic_procedure_agree_lumbar_puncture_con AS contra_lp,
    tbl_subject.demographic_procedure_agree_consent_amyloid_imaging AS agree_to_pet,
    tbl_subject_lab_amyloid.scanned_date AS last_pet,
    tbl_subject.demographic_procedure_agree_consent_pet_note AS contra_pet,
    tbl_subject.demographic_procedure_consent_autopsy AS consent_autopsy,
	tbl_protocol.title as ProtocolTitle,
    tbl_subject.demographic_procedure_agree_consent_imaging_note,
    tbl_subject.demographic_procedure_agree_consent_lumbar_puncture_note,
    tbl_subject.demographic_procedure_agree_consent_pet_note,
    tbl_protocol.id AS protocol_id,
    tbl_protocol.create_date,
    tbl_protocol.status_combo

FROM tbl_subject
LEFT JOIN tbl_visits ON tbl_subject.id = tbl_visits.subject_id
LEFT JOIN tbl_subject_lab_mri ON tbl_subject.id = tbl_subject_lab_mri.subject_id
LEFT JOIN tbl_subject_lab_lp ON tbl_subject.id = tbl_subject_lab_lp.subject_id
LEFT JOIN tbl_subject_lab_amyloid ON tbl_subject.id = tbl_subject_lab_amyloid.subject_id
LEFT JOIN tbl_recruitment ON tbl_subject.id = tbl_recruitment.subject_id
LEFT JOIN tbl_subject_screen ON tbl_subject.id = tbl_subject_screen.subject_id
LEFT JOIN tbl_protocol ON tbl_subject.id = tbl_protocol.id
WHERE tbl_subject.id = $1
ORDER BY tbl_subject.id;
`)

type dwsClient struct {
	DBClient domain.DBAccessor
}

func NewDwsClient(msc domain.DBAccessor) domain.DWSAccessor {
	return &dwsClient{
		DBClient: msc,
	}
}

func (a dwsClient) ReadByID(id int64) (domain.DWS, error) {
	dws := domain.DWS{}

	err := a.DBClient.DB().Get(&dws, dwsQueryByID, id)

	return dws, err
}

func (c *dwsClient) FetchDWSSubjectReferred(id int64) ([]domain.DWSSubjectReferred, error) {
	query := `
		SELECT protocol_id, subject_referred_status_date, subject_referred_status_combo
		FROM tbl_subject_referred
        WHERE (subject_referred_status_combo = 'Enrolled' OR subject_referred_status_combo = 'Completed') AND protocol_id = $1
		`
	rows, err := c.DBClient.DB().Query(query, id)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var results []domain.DWSSubjectReferred
	for rows.Next() {
		var entry domain.DWSSubjectReferred
		if err := rows.Scan(&entry.ProtocolID, &entry.StatusDate, &entry.StatusCombo); err != nil {
			return nil, err
		}
		results = append(results, entry)
	}

	return results, nil
}
