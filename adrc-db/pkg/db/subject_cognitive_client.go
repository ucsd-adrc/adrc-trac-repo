package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

var subjectCogSelectClause = fmt.Sprintf(`
SELECT 
	A.id, 
	A.create_date,
	A.create_by, 
	A.subject_id,
	A.contact_memory_prob_onset_yr,
	A.contact_dx,
	A.contact_diagnosis_date,
	A.contact_dx_source,
	A.ms_brainscan,
	A.ms_brainscan_type,
	A.ms_brainscan_date,
	A.cont_memprob_desc,
	B.mmse,
	B.mmse_date,
	B.mmse_comment,
	A.moca,
	A.moca_date,
	A.moca_comment,
	A.drs,
	A.drs_date,
	A.drs_comment,
	A.ms_day_date,
	A.ms_day_category,
	A.ms_day_wms_r_immediate_recall_a,
	A.ms_day_wms_r_delayed_recall_a,
	A.moca_visual,
	A.moca_naming,
	A.moca_digit,
	A.moca_vigilance,
	A.moca_subtract,
	A.moca_repetition,
	A.moca_fluency,
	A.moca_abstract,
	A.moca_recall,
	A.moca_recall_cue_cat,
	A.moca_recall_cue_choice,
	A.moca_orient,
	A.ms_day_self_assess_q1b,
	A.ms_day_self_assess_q2b,
	A.ms_day_self_assess_q3b,
	A.ms_day_self_assess_q4b,
	A.ms_day_self_assess_q5b,
	A.ms_day_self_assess_q6b,
	A.ms_day_self_assess_q7,
	A.ms_day_self_assess_q8,
	A.ms_day_self_assess_q9,
	A.ms_day_self_assess_q10,
	A.ms_day_self_assess_q11,
	A.contact_memory_prob,
	A.cerad_trial1,
	A.cerad_trial2,
	A.cerad_trial3,
	A.cerad_delay,
	A.cerad_recog,
	A.ms_day_mmse,
	B.lst_moca_yr,
	B.lst_moca_dat,
	B.lst_moca,
	B.lst_mms_yr,
	B.lst_mms_dat,
	B.lst_mms,
	B.lst_drs_yr,
	B.lst_drs_dat,
	B.lst_drs,
	B.lst_cdr_yr,
	B.lst_cdr_dat,
	B.cdrglob,
	B.lst_cog_stat_yr,
	B.lst_cog_stat_dat,
	B.lst_cog_stat,
	B.lst_cog_mem_yr,
	B.lst_cog_mem_dat,
	B.lst_cog_mem,
	B.lst_cog_lan_yr,
	B.lst_cog_lan_dat,
	B.lst_cog_lan,
	B.lst_cog_att_yr,
	B.lst_cog_att_dat,
	B.lst_cog_att,
	B.lst_cog_ex_yr,
	B.lst_cog_ex_dat,
	B.lst_cog_ex,
	B.lst_cog_vis_yr,
	B.lst_cog_vis_dat,
	B.lst_cog_vis,
	B.lst_dxn_yr,
	B.lst_dxn_dat,
	B.lst_dxn,
	B.lst_dx_yr,
	B.lst_dx_dat,
	B.mcimem,
	B.mcilan,
	B.mciatt,
	B.mciex,
	B.mcivis
FROM        %s AS A
LEFT JOIN   %s AS B ON A.subject_id = B.id
`, subjectScreenTableName, subjectTablename)

var subjectCogOrderByClause = `ORDER BY A.id`

var subjectCognitiveQueryAll = fmt.Sprintf(`
%s
%s`, subjectCogSelectClause, subjectCogOrderByClause)

var subjectCognitiveQueryByID = fmt.Sprintf(`
%s
WHERE A.id = $1
%s`, subjectCogSelectClause, subjectCogOrderByClause)

var subjectCognitiveQueryLimit = fmt.Sprintf(`%s
WHERE A.id > $1
%s
LIMIT $2`, subjectCogSelectClause, subjectCogOrderByClause)

var subjectCognitiveQueryCount = fmt.Sprintf(`
SELECT COUNT(ID)
	FROM %s
`, subjectScreenTableName)

type SubjectCognitiveClient struct {
	DBClient domain.DBAccessor
}

// Create implements domain.subjectCognitiveAccessor.
// Return ID of subjectCognitive inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (s SubjectCognitiveClient) Create(subjectCognitive domain.SubjectCognitive) (int64, error) {
	logger.DBLogger.Info("Start", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Create")

	tx := s.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, subjectCognitive, map[string][][]string{
		subjectTablename:       {{"id", "subject_id"}},
		subjectScreenTableName: {{"id", "id"}},
	}, false)
	if err != nil {
		logger.DBLogger.Error("Error on ProcessMultiTableInsert", "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Create")
		logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Create")

		return -1, fmt.Errorf("subjectCognitiveClient.Create: %s", err)
	}

	logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Create")

	return newIDMap[subjectScreenTableName], nil
}

// ReadBySubjectID implements domain.SubjectCognitiveAccessor.
// Return SubjectCognitive entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (s SubjectCognitiveClient) ReadByID(id int64) ([]domain.SubjectCognitive, error) {
	logger.DBLogger.Info("Start", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadByID")
	subjectCognitive := []domain.SubjectCognitive{}

	err := s.DBClient.DB().Select(&subjectCognitive, subjectCognitiveQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on SubjectCognitiveClient.DBClient.DB().Select()", slog.Group(
			"params",
			"subjectCognitive", &subjectCognitive,
			"subjectCognitiveQueryByID", subjectCognitiveQueryByID,
			"id", id), "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadByID")

	return subjectCognitive, err
}

// ReadAll implements domain.SubjectCognitiveAccessor.
// Return list of all SubjectCognitives currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (s SubjectCognitiveClient) ReadAll() ([]domain.SubjectCognitive, error) {
	logger.DBLogger.Info("Start", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadAll")

	subjectCogs := []domain.SubjectCognitive{}

	if err := s.DBClient.DB().Select(&subjectCogs, subjectCognitiveQueryAll); err != nil {
		logger.DBLogger.Error("Error on SubjectCognitiveClient.DBClient.DB().Select()", slog.Group(
			"params",
			"subjectCogs", &subjectCogs,
			"subjectCognitiveQueryAll", subjectCognitiveQueryAll), "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadAll")

		logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadAll")

		return make([]domain.SubjectCognitive, 0), err
	}

	logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadAll")

	return subjectCogs, nil
}

// Internal readByID
// Returns a single domain.SubjectCognitive
func (client SubjectCognitiveClient) readByID(id int64) (domain.SubjectCognitive, error) {
	logger.DBLogger.Info("Start", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.readByID")

	subjectCognitive := domain.SubjectCognitive{}

	err := client.DBClient.DB().Get(&subjectCognitive, subjectCognitiveQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on SubjectCognitiveClient.DBClient.DB().Get()", slog.Group(
			"params",
			"subjectCognitive", &subjectCognitive,
			"subjectCognitiveQueryByID", subjectCognitiveQueryByID,
			"id", id), "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.readByID")

	return subjectCognitive, err
}

// ReadRange implements domain.SubjectCognitiveAccessor.
// Return a range of SubjectCognitives entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned SubjectCognitive as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (s SubjectCognitiveClient) ReadRange(offset int64, limit int64) ([]domain.SubjectCognitive, int64, error) {
	logger.DBLogger.Info("Start", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadRange")

	subjectCogs := []domain.SubjectCognitive{}
	var count int64

	if err := s.DBClient.DB().Get(&count, subjectCognitiveQueryCount); err != nil {
		logger.DBLogger.Error("Error on SubjectCognitiveClient.DBClient.DB().Get()", slog.Group(
			"params",
			"count", &count,
			"subjectCognitiveQueryCount", subjectCognitiveQueryCount), "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadRange")

		return subjectCogs, count, err
	}

	if limit == 0 {
		subjectCognitives, err := s.ReadAll()
		if err != nil {
			logger.DBLogger.Error("Error on SubjectCognitiveClient.ReadAll()", "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadRange")
			logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadRange")

			return subjectCognitives, count, err
		}

		logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadRange")

		return subjectCogs, count, nil
	}

	if err := s.DBClient.DB().Select(&subjectCogs, subjectCognitiveQueryLimit, offset, limit); err != nil {
		logger.DBLogger.Error("Error on SubjectCognitiveClient.DBClient.DB().Select()", slog.Group(
			"params",
			"subjectCogs", &subjectCogs,
			"subjectCognitiveQueryLimit", subjectCognitiveQueryLimit,
			"offset", offset,
			"limit", limit), "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadRange")

		return make([]domain.SubjectCognitive, 0), count, err
	}

	logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.ReadRange")

	return subjectCogs, count, nil
}

// DeleteAll implements domain.SubjectCognitiveAccessor.
// Delete all rows from subject table
// Return error if TRUNCATE operation is unsuccessful.
func (s SubjectCognitiveClient) DeleteAll() error {
	logger.DBLogger.Info("Start", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.DeleteAll")

	err := s.DBClient.DeleteAll(subjectScreenTableName)

	if err != nil {
		logger.DBLogger.Error("Error on SubjectCognitiveClient.DBClient.DeleteAll()", slog.Group(
			"params",
			"subjectScreenTableName", subjectScreenTableName), "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.DeleteAll")
	}

	logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.DeleteAll")

	return err
}

func NewSubjectCognitiveClient(msc domain.DBAccessor) domain.SubjectCognitiveAccessor {
	return SubjectCognitiveClient{
		DBClient: msc,
	}
}

func (client SubjectCognitiveClient) Update(id int64, subjectCognitive domain.SubjectCognitive, fields []string) (domain.SubjectCognitive, error) {
	logger.DBLogger.Info("Start", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")

	emptySubjectCognitive := domain.SubjectCognitive{}
	oldSubjectCognitive, err := client.readByID(id)
	if err != nil {
		logger.DBLogger.Error(fmt.Sprintf("Error on SubjectCognitiveClient.readByID(), Issue looking up by id [%d] ", id), slog.Group(
			"params",
			"id", id), "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")
		logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")

		return emptySubjectCognitive, fmt.Errorf("subjectCognitiveClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")

		return oldSubjectCognitive, err
	}

	tx := client.DBClient.DB().MustBegin()
	updateStmts, err := GenerateUpdateStatements(*tx, subjectCognitive, fields, map[string][]string{
		subjectTablename:       {"id", "subject_id"},
		subjectScreenTableName: {"id", "id"},
	})

	subjectCognitive.ID = id
	if err != nil {
		logger.DBLogger.Error("Error on GenerateUpdateStatements", "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")
		logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")

		return emptySubjectCognitive, fmt.Errorf("subjectCognitiveClient.Update GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(subjectCognitive); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				logger.DBLogger.Error("Executing UPDATE critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")
				logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")

				return emptySubjectCognitive, fmt.Errorf("subjectCognitiveClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			logger.DBLogger.Error("Executing UPDATE error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")
			logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")

			return emptySubjectCognitive, fmt.Errorf("subjectCognitiveClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on subjectCognitive! Unable to complete transactions", "error", commitErr.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")
		logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")

		return emptySubjectCognitive, fmt.Errorf("UPDATE failure on subjectCognitive! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.Update")

	return client.readByID(id)
}

// Need to test
// DeleteByID implements domain.SubjectCognitiveAccessor.
// DeleteByID entry from SubjectCognitive table by ID.
// Return error if deletion is unsuccessful.
func (client SubjectCognitiveClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, subjectScreenTableName)

	if err != nil {
		logger.DBLogger.Error("Error on SubjectCognitiveClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"subjectScreenTableName", subjectScreenTableName), "error", err.Error(), "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "SubjectCognitiveClient", "function", "SubjectCognitiveClient.DeleteByID")

	return err
}
