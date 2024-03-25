package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

var subjectRegistryQueryBySubjectID = fmt.Sprintf(`
SELECT
	A.id,
    B.exclude_all_protocols,
    B.exclude_all_date,
    B.exclude_all_reason,
	A.naccid,
	A.guid,
	A.ucsd_mrn,
	C.subject_referred_status_combo,
	C.enrollment_date,
	C.subject_referred_status_date,
	A.demographic_study_partner,
	A.demographic_study_partner_adrcid,
	A.demographic_consent_caregiver,
	A.demographic_agree_consent_surrogate_signed,
	A.surrogate_date,
	A.surrogate_name,
	A.consents_homebound,
	A.demographic_access_to_transportation,
	A.demographic_agree_to_release_address_to_driver,
	A.demographic_agree_outside_contact,
	A.demographic_procedure_agree_experimental_medication,
	A.demographic_procedure_consent_autopsy,
	A.demographic_procedure_consent_autopsy_eyes,
	A.demographic_procedure_consent_autopsy_chord,
	A.demographic_procedure_agree_consent_imaging,
	A.demographic_procedure_agree_consent_imaging_con,
	A.demographic_procedure_agree_consent_imaging_note,
	A.demographic_procedure_agree_lumbar_puncture,
	A.demographic_procedure_agree_lumbar_puncture_con,
	A.demographic_procedure_agree_consent_lumbar_puncture_note,
	A.demographic_procedure_agree_consent_amyloid_imaging_con,
	A.demographic_procedure_agree_consent_pet_note,
	A.demographic_procedure_agree_consent_saliva,
	A.demographic_procedure_agree_consent_saliva_con,
	A.demographic_procedure_agree_consent_saliva_note,
	A.demographic_procedure_agree_consent_stool,
	A.demographic_procedure_agree_consent_skin_punch,
	A.demographic_procedure_agree_consent_tcd_pwv,
	A.dod,
	A.time_died,
	A.cause_of_death,
	A.where_died,
	A.autopsy,
	A.autopsy_letter_date_sent,
	A.sympathy_letter_date_sent,
	A.demographic_procedure_agree_body_donation,
	A.path_id,
	A.non_adc_autopsy,
	A.death_autopsy_notes
FROM 
	%s AS A LEFT JOIN
	%s AS B ON A.id = B.subject_id LEFT JOIN
	%s AS C ON A.id = C.subject_id
WHERE 
	A.id = $1 AND
	C.protocol_id = 346
%s`, subjectTablename, recruitmentInfoTablename, subjectReferredTablename, orderClause)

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
	emptySubjectRegistry := domain.SubjectRegistry{}
	oldSubjectRegistry, err := client.readByID(id)
	if err != nil {
		return emptySubjectRegistry, fmt.Errorf("subjectRegistryClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		return oldSubjectRegistry, err
	}

	tx := client.DBClient.DB().MustBegin()
	updateStmts, err := GenerateUpdateStatements(*tx, subjectRegistry, fields, map[string][]string{
		subjectTablename:         {"id", "id"},
		subjectReferredTablename: {"subject_id", "id"},
		recruitmentInfoTablename: {"subject_id", "id"},
	})

	subjectRegistry.SubjectID = id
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
