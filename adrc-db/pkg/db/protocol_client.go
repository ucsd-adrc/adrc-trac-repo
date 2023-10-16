package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const protocolTablename = `tbl_protocol`
const protocolSelectClause = `
SELECT
	id,
	create_date,
	create_by,
	COALESCE(status_id, 0)                  AS status_id,
	start_date,
	end_date,
	COALESCE(title, "")                     AS title,
	COALESCE(abbreviation, "")              AS abbreviation,
	COALESCE(description, "")               AS description,
	COALESCE(primary_investigator_id, 0)    AS primary_investigator_id,
	COALESCE(secondary_investigator_id, 0)  AS secondary_investigator_id,
	COALESCE(funding_src_id, 0)             AS funding_src_id,
	funding_start_date,
	funding_end_date,
	COALESCE(grant_key, "")                 AS grant_key,
	COALESCE(ucsd_IRB_key, "")              AS ucsd_IRB_key,
	ucsd_IRB_initial_approval_date,
	ucsd_IRB_current_approval_date,
	ucsd_IRB_expire_date,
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
	COALESCE(scanner_location, "")          AS scanner_location,
	require_blood_work,
	require_mri,
	require_neuropsych_testing,
	require_lumbar_puncture,
	require_pet_tau,
	require_pet_amyloid,
	require_skin_biopsy,
	require_brain_autopsy,
	require_other,
	COALESCE(require_other_note, "")        AS require_other_note
`

var protocolQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", protocolSelectClause, protocolTablename, orderClause)
var protocolQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = ?\n%s", protocolSelectClause, protocolTablename, orderClause)
var protocolQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > ?\n%s\nLIMIT ?", protocolSelectClause, protocolTablename, orderClause)
var protocolQueryCount = fmt.Sprintf(`
SELECT count(id)
  FROM %s
`, protocolTablename)

type protocolClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.ProtocolAccessor.
func (client protocolClient) Create(domain.Protocol) (int, error) {
	panic("unimplemented")
}

// Delete implements domain.ProtocolAccessor.
func (client protocolClient) Delete(id int) error {
	panic("unimplemented")
}

// ReadByID implements domain.ProtocolAccessor.
// Return Protocol entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client protocolClient) ReadByID(id int) (domain.Protocol, error) {
	protocol := domain.Protocol{}

	err := client.DBClient.DB().Get(&protocol, protocolQueryByID, id)

	return protocol, err
}

// ReadRange implements domain.ProtocolAccessor.
// Return a range of Protocol entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned protocol as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (client protocolClient) ReadRange(offset int, limit int) ([]domain.Protocol, int, error) {
	protocols := []domain.Protocol{}
	var count int

	if err := client.DBClient.DB().Get(&count, protocolQueryCount); err != nil {
		return protocols, count, err
	}

	if limit == 0 {
		protocols, err := client.ReadAll()
		if err != nil {
			return protocols, count, err
		}

		return protocols, count, nil
	}

	if err := client.DBClient.DB().Select(&protocols, protocolQueryLimit, offset, limit); err != nil {
		return make([]domain.Protocol, 0), count, err
	}

	return protocols, count, nil
}

// ReadAll implements domain.ProtocolAccessor.
// Return list of all Protocols currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (client protocolClient) ReadAll() ([]domain.Protocol, error) {
	protocols := []domain.Protocol{}

	if err := client.DBClient.DB().Select(&protocols, protocolQueryAll); err != nil {
		return make([]domain.Protocol, 0), err
	}

	return protocols, nil
}

// Update implements domain.ProtocolAccessor.
// Return modified entry for Protocol entry updated in table.
// Return error upon encountering any failure in the query.
func (client protocolClient) Update(id int, protocol domain.Protocol, fields []string) (domain.Protocol, error) {
	if len(fields) == 0 {
		return client.ReadByID(id)
	}

	query := CreateUpdateQuery(protocolTablename, protocol, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyProtocol := domain.Protocol{}

	protocol.ID = id
	if _, err := tx.NamedExec(query, protocol); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptyProtocol, fmt.Errorf("UPDATE critical error on protocol! Unable to rolback, error: %s", rollbackErr)
		}
		return emptyProtocol, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", protocolTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyProtocol, fmt.Errorf("UPDATE failure on protocol! Unable to complete transactions, error: %s", commitErr)
	}

	return client.ReadByID(protocol.ID)
}

func NewProtocolClient(msc domain.DBAccessor) domain.ProtocolAccessor {
	return protocolClient{
		DBClient: msc,
	}
}
