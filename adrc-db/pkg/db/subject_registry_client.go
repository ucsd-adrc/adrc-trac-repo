package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectRegistrySelectClause = `
SELECT
	id,
	naccid,
	guid,
	ucsd_mrn,
	demographic_vip,
	status_of_registry_protocol,
	enrollment_date,
	status_date,
	demographic_study_partner,
	demographic_study_partner_registry_id,
	demographic_consent_caregiver,
	demographic_agree_consent_surrogate_signed,
	surrogate_date,
	consents_homebound,
	demographic_access_to_transportation,
	demographic_agree_to_release_address_to_driver,
	demographic_agree_outside_contact,
	demographic_procedure_agree_experimental_medication,
	demographic_procedure_consent_autopsy,
	demographic_procedure_consent_autopsy_eyes,
	demographic_procedure_consent_autopsy_chord,
	demographic_procedure_agree_consent_imaging,
	demographic_procedure_agree_consent_imaging_con,
	demographic_procedure_agree_consent_imaging_note,
	demographic_procedure_agree_lumbar_puncture,
	demographic_procedure_agree_lumbar_puncture_con,
	demographic_procedure_agree_consent_lumbar_puncture_note,
	demographic_procedure_agree_consent_amyloid_imaging_con,
	demographic_procedure_agree_consent_pet_note,
	demographic_procedure_agree_consent_saliva,
	demographic_procedure_agree_consent_saliva_con,
	demographic_procedure_agree_consent_saliva_note,
	demographic_procedure_agree_consent_stool,
	demographic_procedure_agree_consent_skin_punch,
	demographic_procedure_agree_consent_tcd_pwv,
	dod,
	time_died,
	cause_of_death,
	where_died,
	autopsy,
	autopsy_letter_date_sent,
	sympathy_letter_date_sent,
	demographic_procedure_agree_body_donation,
	path_id,
	non_adc_autopsy,
	death_autopsy_notes
`

var subjectRegistryQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", subjectRegistrySelectClause, subjectTablename, orderClause)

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

func (client subjectRegistryClient) readByID(id int64) (domain.SubjectRegistry, error) {
	registry := domain.SubjectRegistry{}

	err := client.DBClient.DB().Get(&registry, subjectRegistryQueryBySubjectID, id)

	return registry, err
}

func (client subjectRegistryClient) Update(id int64, subjectRegistry domain.SubjectRegistry, fields []string) (domain.SubjectRegistry, error) {
	if len(fields) == 0 {
		return client.readByID(id)
	}

	tx := client.DBClient.DB().MustBegin()
	updateStmts, err := GenerateUpdateStatements(*tx, subjectRegistry, fields)

	emptySubjectRegistry := domain.SubjectRegistry{}
	subjectRegistry.ID = id
	if err != nil {
		return emptySubjectRegistry, fmt.Errorf("subjectRegistryClient.Update GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(subjectRegistry); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return emptySubjectRegistry, fmt.Errorf("subjectRegistryClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return emptySubjectRegistry, fmt.Errorf("subjectRegistryClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptySubjectRegistry, fmt.Errorf("UPDATE failure on subjectRegistry! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id)
}

// Create implements domain.subjectRegistryAccessor.
// Return ID of subjectRegistry inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client subjectRegistryClient) Create(subjectRegistry domain.SubjectRegistry) (int64, error) {
	var id int64
	tx := client.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, subjectRegistry)
	if err != nil {
		return -1, fmt.Errorf("subjectRegistryClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, subjectRegistry); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return -1, fmt.Errorf("subjectRegistryClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return -1, fmt.Errorf("subjectRegistryClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}
	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("subjectRegistryClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

// Need to test
// DeleteByID implements domain.SubjectRegistryAccessor.
// DeleteByID entry from SubjectRegistry table by ID.
// Return error if deletion is unsuccessful.
func (client subjectRegistryClient) DeleteByID(id int64) error {
	return client.DBClient.DeleteByID(id, subjectTablename)
}
