package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const protocolInfoSelectClause = `
SELECT
	id,
	COALESCE(description, '')               AS description,
	COALESCE(primary_contact_staff_id, 0)   AS primary_contact_staff_id,
	COALESCE(primary_investigator_id, 0)    AS primary_investigator_id,
	COALESCE(secondary_investigator_id, 0)  AS secondary_investigator_id,
	COALESCE(funding_source_combo, '')      AS funding_source_combo,
	funding_start_date,
	funding_end_date,
	COALESCE(grant_key, '')                 AS grant_key,
	COALESCE("ucsd_IRB_key", '')            AS "ucsd_IRB_key",
	"ucsd_IRB_initial_approval_date",
	"ucsd_IRB_current_approval_date",
	"ucsd_IRB_expire_date",
	start_date,
	end_date,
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
	COALESCE(combo_subject_language, '')    AS combo_subject_language,
	COALESCE(scanner_type_combo, '')        AS scanner_type_combo,
	COALESCE(scanner_location, '')          AS scanner_location,
	require_blood_work,
	require_mri,
	require_neuropsych_testing,
	require_lumbar_puncture,
	require_pet_tau,
	COALESCE(tau_pet_tracers, '')           AS tau_pet_tracers,
	require_pet_amyloid,
	COALESCE(amyloid_pet_tracers, '')       AS amyloid_pet_tracers,
	require_skin_biopsy,
	require_brain_autopsy,
	require_other,
	COALESCE(require_other_note, '')        AS require_other_note,
	require_pwv
`

var protocolInfoQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", protocolInfoSelectClause, protocolTablename, orderClause)

type protocolInfoClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.ProtocolInfoAccessor.
// Return ID of ProtocolInfo inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client protocolInfoClient) Create(protocolInfo domain.ProtocolInfo) (int, error) {
	logger.DBLogger.Info("Start", "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

	var id int
	tx := client.DBClient.DB().MustBegin()

	query := CreateInsertQuery(protocolTablename, protocolInfo)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		logger.DBLogger.Error("Error w/ PrepareNamed", slog.Group(
			"params",
			"query", query), "error", err.Error(), "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

		logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

		return -1, fmt.Errorf("protocolInfoClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, protocolInfo); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("CREATE critical error on protocolInfo! Unable to rollback", "error", rollbackErr.Error(), "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

			logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

			return -1, fmt.Errorf("CREATE critical error on protocolInfo! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", protocolTablename), "error", err.Error(), "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

		logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

		return -1, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", protocolTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("CREATE failure on protocolInfo! Unable to complete transactions", "error", commitErr.Error(), "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

		logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

		return -1, fmt.Errorf("CREATE failure on protocolInfo! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Create")

	return id, nil
}

// DeleteByID implements domain.ProtocolInfoAccessor.
// DeleteByID ProtocolInfo entry from table by ID.
// Return error if deletion is unsuccessful.
func (client protocolInfoClient) DeleteByID(id int) error {
	logger.DBLogger.Info("Start", "service", "protocolInfoClient", "function", "protocolInfoClient.DeleteByID")

	err := client.DBClient.DeleteByID(int64(id), protocolTablename)

	if err != nil {
		logger.DBLogger.Error("Error w/ protocolInfoClient.DBClient.DB().Get()", slog.Group(
			"params",
			"int64(id)", int64(id),
			"protocolTablename", protocolTablename), "error", err.Error(), "service", "protocolInfoClient", "function", "protocolInfoClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.DeleteByID")

	return err
	// return client.DBClient.DeleteByID(int64(id), protocolTablename)
}

// ReadByID implements domain.ProtocolInfoAccessor.
// Return ProtocolInfo entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client protocolInfoClient) ReadByID(id int) (domain.ProtocolInfo, error) {
	logger.DBLogger.Info("Start", "service", "protocolInfoClient", "function", "protocolInfoClient.ReadByID")

	protocolInfo := domain.ProtocolInfo{}

	err := client.DBClient.DB().Get(&protocolInfo, protocolInfoQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error w/ protocolInfoClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&protocolInfo", &protocolInfo,
			"protocolInfoQueryByID", protocolInfoQueryByID,
			"id", id), "error", err.Error(), "service", "protocolInfoClient", "function", "protocolInfoClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.ReadByID")

	return protocolInfo, err
}

// Update implements domain.ProtocolInfoAccessor.
// Return modified entry for ProtocolInfo entry updated in table.
// Return error upon encountering any failure in the query.
func (client protocolInfoClient) Update(id int, protocolInfo domain.ProtocolInfo, fields []string) (domain.ProtocolInfo, error) {
	logger.DBLogger.Info("Start", "service", "protocolInfoClient", "function", "protocolInfoClient.Update")

	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Update")

		return client.ReadByID(id)
	}

	query := CreateUpdateQuery(protocolTablename, protocolInfo, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyProtocolInfo := domain.ProtocolInfo{}

	protocolInfo.ID = id
	if _, err := tx.NamedExec(query, protocolInfo); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on protocolInfo! Unable to rollback", "error", rollbackErr.Error(), "service", "protocolInfoClient", "function", "protocolInfoClient.Update")

			logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Update")

			return emptyProtocolInfo, fmt.Errorf("UPDATE critical error on protocolInfo! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", protocolTablename), "error", err.Error(), "service", "protocolInfoClient", "function", "protocolInfoClient.Update")

		logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Update")

		return emptyProtocolInfo, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", protocolTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on protocolInfo! Unable to complete transactions", "error", commitErr.Error(), "service", "protocolInfoClient", "function", "protocolInfoClient.Update")

		logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Update")

		return emptyProtocolInfo, fmt.Errorf("UPDATE failure on protocolInfo! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "protocolInfoClient", "function", "protocolInfoClient.Update")
	return client.ReadByID(protocolInfo.ID)
}

func NewProtocolInfoClient(dbClient domain.DBAccessor) domain.ProtocolInfoAccessor {
	return protocolInfoClient{
		DBClient: dbClient,
	}
}
