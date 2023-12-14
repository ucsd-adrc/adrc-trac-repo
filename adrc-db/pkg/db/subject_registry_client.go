package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectRegistryTablename = `tbl_subject_registry`
const subjectRegistrySelectClause = `
SELECT
	id,
	create_date,
	create_by,
	subject_id,
	COALESCE(naccid, '')														AS naccid,
	COALESCE(guid, '')															AS guid,
	COALESCE(ucsd_mrn, '')														AS ucsd_mrn,
	COALESCE(consent_registry_on_file, '')										AS consent_registry_on_file,
	COALESCE(demographic_consent_version, '')									AS demographic_consent_version,
	demographic_consent_version_date,
	COALESCE(wants_diagnosis, '')												AS wants_diagnosis,
	COALESCE(wants_neuropsych, '') 												AS wants_neuropsych,
	COALESCE(feedback_to, '') 													AS feedback_to,
	COALESCE(feedback_by_email, '') 											AS feedback_by_email,
	COALESCE(status_of_registry_protocol, '') 									AS status_of_registry_protocol,
	status_date,
	enrollment_date,
	COALESCE(demographic_procedure_consent_autopsy, '') 						AS demographic_procedure_consent_autopsy,
	COALESCE(demographic_procedure_agree_consent_autopsy_signed, '') 			AS demographic_procedure_agree_consent_autopsy_signed,
	COALESCE(demographic_procedure_consent_autopsy_eyes, '') 					AS demographic_procedure_consent_autopsy_eyes,
	COALESCE(demographic_procedure_consent_autopsy_chord, '') 					AS demographic_procedure_consent_autopsy_chord,
	COALESCE(mortuary_plans, '') 												AS mortuary_plans,
	COALESCE(demographic_procedure_agree_experimental_medication, '') 			AS demographic_procedure_agree_experimental_medication,
	COALESCE(demographic_procedure_agree_consent_imaging, '') 					AS demographic_procedure_agree_consent_imaging,
	COALESCE(demographic_procedure_agree_consent_imaging_signed, '') 			AS demographic_procedure_agree_consent_imaging_signed,
	COALESCE(demographic_procedure_agree_consent_imaging_con, '')				AS demographic_procedure_agree_consent_imaging_con,
	COALESCE(demographic_procedure_agree_consent_imaging_note, '')				AS demographic_procedure_agree_consent_imaging_note,
	COALESCE(demographic_procedure_agree_lumbar_puncture, '')					AS demographic_procedure_agree_lumbar_puncture,
	COALESCE(demographic_procedure_agree_lumbar_puncture_signed, '')			AS demographic_procedure_agree_lumbar_puncture_signed,
	COALESCE(demographic_procedure_agree_lumbar_puncture_con, '')				AS demographic_procedure_agree_lumbar_puncture_con,
	COALESCE(demographic_procedure_agree_consent_lumbar_puncture_note, '')		AS demographic_procedure_agree_consent_lumbar_puncture_note,
	COALESCE(demographic_procedure_agree_consent_amyloid_imaging, '')			AS demographic_procedure_agree_consent_amyloid_imaging,
	COALESCE(demographic_procedure_agree_consent_amyloid_imaging_con, '')		AS demographic_procedure_agree_consent_amyloid_imaging_con,
	COALESCE(demographic_procedure_agree_consent_pet_note, '')					AS demographic_procedure_agree_consent_pet_note,
	COALESCE(demographic_procedure_agree_consent_saliva, '')					AS demographic_procedure_agree_consent_saliva,
	COALESCE(demographic_procedure_agree_consent_saliva_con, '')				AS demographic_procedure_agree_consent_saliva_con,
	COALESCE(demographic_procedure_agree_consent_saliva_note, '')				AS demographic_procedure_agree_consent_saliva_note,
	COALESCE(demographic_agree_outside_contact, '')								AS demographic_agree_outside_contact,
	COALESCE(demographic_agree_consent_surrogate_signed, '')					AS demographic_agree_consent_surrogate_signed,
	COALESCE(surrogate_date, '')												AS surrogate_date,
	COALESCE(demographic_procedure_agree_consent_stool, '')						AS demographic_procedure_agree_consent_stool,
	COALESCE(demographic_procedure_agree_consent_skin_punch, '')				AS demographic_procedure_agree_consent_skin_punch,
	COALESCE(demographic_procedure_agree_consent_tcd_pwv, '')					AS demographic_procedure_agree_consent_tcd_pwv,
	COALESCE(demographic_veteran, '')											AS demographic_veteran,
	COALESCE(demographic_consent_caregiver, '')									AS demographic_consent_caregiver,
	COALESCE(release_records_signed, '')										AS release_records_signed,
	COALESCE(release_records_physician, '')										AS release_records_physician,
	COALESCE(demographic_consent_comment, '')									AS demographic_consent_comment,
	consents_homebound,
	demographic_access_to_transportation,
	demographic_agree_to_release_address_to_driver,
	COALESCE(demographic_study_partner, '')										AS demographic_study_partner,
	COALESCE(demographic_study_partner_registry_id, 0)							AS demographic_study_partner_registry_id,
	COALESCE(demographic_vip, '')												AS demographic_vip,
	dod,
	COALESCE(time_died, '')														AS time_died,
	COALESCE(cause_of_death, '')												AS cause_of_death,
	COALESCE(where_died, '')													AS where_died,
	COALESCE(autopsy, '')														AS autopsy,
	autopsy_letter_date_sent,
	COALESCE(demographic_procedure_agree_body_donation, '')						AS demographic_procedure_agree_body_donation,
	COALESCE(path_id, '')														AS path_id,
	sympathy_letter_date_sent,
	non_adc_autopsy,
	COALESCE(death_autopsy_notes, '')											AS death_autopsy_notes
`

var subjectRegistryQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", subjectRegistrySelectClause, subjectRegistryTablename, orderClause)
var subjectRegistryQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, subjectRegistryTablename)
var subjectRegistryQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, subjectRegistryTablename)

type subjectRegistryClient struct {
	DBClient domain.DBAccessor
}

// ReadBySubjectID implements domain.SubjectRegistryAccessor.
// Return subjectRegistry entry from table by SubjectID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client subjectRegistryClient) ReadBySubjectID(subjectId int64) ([]domain.SubjectRegistry, error) {
	registry := []domain.SubjectRegistry{}

	err := client.DBClient.DB().Select(&registry, subjectRegistryQueryBySubjectID, subjectId)

	return registry, err
}

func NewSubjectRegistryClient(msc domain.DBAccessor) domain.SubjectRegistryAccessor {
	return subjectRegistryClient{
		DBClient: msc,
	}
}
