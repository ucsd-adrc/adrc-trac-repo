package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const protocolInfoSelectClause = `
SELECT
	id,
	COALESCE(description, '')               AS description,
	COALESCE(primary_investigator_id, 0)    AS primary_investigator_id,
	COALESCE(secondary_investigator_id, 0)  AS secondary_investigator_id,
	COALESCE(funding_src_id, 0)             AS funding_src_id,
	funding_start_date,
	funding_end_date,
	COALESCE(grant_key, '')                 AS grant_key,
	COALESCE("ucsd_IRB_key", '')            AS "ucsd_IRB_key",
	"ucsd_IRB_initial_approval_date",
	"ucsd_IRB_current_approval_date",
	"ucsd_IRB_expire_date",
	enrollment_start_date,
	enrollment_end_date,
	COALESCE(assigned_subjects_count, 0)    AS assigned_subjects_count,
	adrc_enroll_is_necessary,
	subject_dx_normal,
	subject_dx_mci,
	subject_dx_ad,
	subject_dx_dlb,
	subject_dx_pdd,
	subject_dx_ftd,
	subject_dx_pdmci,
	subject_dx_psp,
	subject_dx_cbd,
	COALESCE(subject_age_min, 0)            AS subject_age_min,
	COALESCE(subject_age_max, 0)            AS subject_age_max,
	COALESCE(subject_mmse_min, 0)           AS subject_mmse_min,
	COALESCE(subject_mmse_max, 0)           AS subject_mmse_max,
	COALESCE(subject_moca_min, 0)           AS subject_moca_min,
	COALESCE(subject_moca_max, 0)           AS subject_moca_max,
	subject_lang_english,
	subject_lang_spanish,
	subject_lang_bilingual,
	COALESCE(scanner_type_id, 0)            AS scanner_type_id,
	COALESCE(scanner_location, '')          AS scanner_location,
	require_blood_work,
	require_mri,
	require_neuropsych_testing,
	require_lumbar_puncture,
	require_pet_tau,
	require_pet_amyloid,
	require_skin_biopsy,
	require_brain_autopsy,
	require_other,
	COALESCE(require_other_note, '')        AS require_other_note
`

var protocolInfoQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", protocolInfoSelectClause, protocolTablename, orderClause)
var protocolInfoQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", protocolInfoSelectClause, protocolTablename, orderClause)
var protocolInfoQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", protocolInfoSelectClause, protocolTablename, orderClause)
var protocolInfoQueryCount = fmt.Sprintf(`
SELECT count(id)
  FROM %s
`, protocolTablename)

type protocolInfoClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.ProtocolInfoAccessor.
// Return ID of ProtocolInfo inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client protocolInfoClient) Create(protocolInfo domain.ProtocolInfo) (int, error) {
	var id int
	tx := client.DBClient.DB().MustBegin()

	query := CreateInsertQuery(protocolTablename, protocolInfo)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		return -1, fmt.Errorf("protocolInfoClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, protocolInfo); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return -1, fmt.Errorf("CREATE critical error on protocolInfo! Unable to rolback, error: %s", rollbackErr)
		}
		return -1, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", protocolTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("CREATE failure on protocolInfo! Unable to complete transactions, error: %s", commitErr)
	}

	return id, nil
}

// DeleteByID implements domain.ProtocolInfoAccessor.
// DeleteByID ProtocolInfo entry from table by ID.
// Return error if deletion is unsuccessful.
func (client protocolInfoClient) DeleteByID(id int) error {
	return client.DBClient.DeleteByID(int64(id), protocolTablename)
}

// ReadByID implements domain.ProtocolInfoAccessor.
// Return ProtocolInfo entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client protocolInfoClient) ReadByID(id int) (domain.ProtocolInfo, error) {
	protocolInfo := domain.ProtocolInfo{}

	err := client.DBClient.DB().Get(&protocolInfo, protocolInfoQueryByID, id)

	return protocolInfo, err
}

// ReadRange implements domain.ProtocolInfoAccessor.
// Return a range of ProtocolInfo entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned protocolInfo as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (client protocolInfoClient) ReadRange(offset int, limit int) ([]domain.ProtocolInfo, int, error) {
	protocolInfo := []domain.ProtocolInfo{}
	var count int

	if err := client.DBClient.DB().Get(&count, protocolInfoQueryCount); err != nil {
		return protocolInfo, count, err
	}

	if limit == 0 {
		protocolInfos, err := client.ReadAll()
		if err != nil {
			return protocolInfos, count, err
		}

		return protocolInfos, count, nil
	}

	if err := client.DBClient.DB().Select(&protocolInfo, protocolQueryLimit, offset, limit); err != nil {
		return make([]domain.ProtocolInfo, 0), count, err
	}

	return protocolInfo, count, nil
}

// ReadAll implements domain.ProtocolInfoAccessor.
// Return list of all ProtocolInfo currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (client protocolInfoClient) ReadAll() ([]domain.ProtocolInfo, error) {
	protocolInfo := []domain.ProtocolInfo{}

	if err := client.DBClient.DB().Select(&protocolInfo, protocolInfoQueryAll); err != nil {
		return make([]domain.ProtocolInfo, 0), err
	}

	return protocolInfo, nil
}

// Update implements domain.ProtocolInfoAccessor.
// Return modified entry for ProtocolInfo entry updated in table.
// Return error upon encountering any failure in the query.
func (client protocolInfoClient) Update(id int, protocolInfo domain.ProtocolInfo, fields []string) (domain.ProtocolInfo, error) {
	if len(fields) == 0 {
		return client.ReadByID(id)
	}

	query := CreateUpdateQuery(protocolTablename, protocolInfo, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyProtocolInfo := domain.ProtocolInfo{}

	protocolInfo.ID = id
	if _, err := tx.NamedExec(query, protocolInfo); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptyProtocolInfo, fmt.Errorf("UPDATE critical error on protocolInfo! Unable to rolback, error: %s", rollbackErr)
		}
		return emptyProtocolInfo, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", protocolTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyProtocolInfo, fmt.Errorf("UPDATE failure on protocolInfo! Unable to complete transactions, error: %s", commitErr)
	}

	return client.ReadByID(protocolInfo.ID)
}

func NewProtocolInfoClient(dbClient domain.DBAccessor) domain.ProtocolInfoAccessor {
	return protocolInfoClient{
		DBClient: dbClient,
	}
}
