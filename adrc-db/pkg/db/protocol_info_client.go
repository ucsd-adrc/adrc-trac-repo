package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const protocolInfoSelectClause = `
SELECT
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

var protocolInfoQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", protocolInfoSelectClause, protocolTablename, orderClause)
var protocolInfoQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", protocolInfoSelectClause, protocolTablename, orderClause)
var protocolInfoQueryCount = fmt.Sprintf(`
SELECT count(id)
  FROM %s
`, protocolTablename)

type protocolInfoClient struct {
	DBClient domain.DBAccessor
}
