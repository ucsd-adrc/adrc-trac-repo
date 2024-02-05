package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

var subjectCogSelectClause = `
SELECT 
	id, 
	create_date,
	create_by, 
	contact_memory_prob_onset_yr,
	contact_dx,
	contact_diagnosis_date,
	contact_dx_source,
	ms_brainscan,
	ms_brainscan_type,
	ms_brainscan_date,
	cont_memprob_desc,
	mmse,
	mmse_date,
	mmse_comment,
	moca,
	moca_date,
	moca_comment,
	drs,
	drs_date,
	drs_comment,
	ms_day_date,
	ms_day_category,
	ms_day_wms_r_immediate_recall_a,
	ms_day_wms_r_delayed_recall_a,
	moca_visual,
	moca_naming,
	moca_digit,
	moca_vigilance,
	moca_subtract,
	moca_repetition,
	moca_fluency,
	moca_abstract,
	moca_recall,
	moca_recall_cue_cat,
	moca_recall_cue_choice,
	moca_orient,
	ms_day_self_assess_q1b,
	ms_day_self_assess_q2b,
	ms_day_self_assess_q3b,
	ms_day_self_assess_q4b,
	ms_day_self_assess_q5b,
	ms_day_self_assess_q6b,
	ms_day_self_assess_q7,
	ms_day_self_assess_q8,
	ms_day_self_assess_q9,
	ms_day_self_assess_q10,
	ms_day_self_assess_q11,
	contact_memory_prob,
	cerad_trial1,
	cerad_trial2,
	cerad_trial3,
	cerad_delay,
	cerad_recog,
	ms_day_mmse,
	lst_moca_yr,
	lst_moca_dat,
	lst_moca,
	lst_mms_yr,
	lst_mms_dat,
	lst_mms,
	lst_drs_yr,
	lst_drs_dat,
	lst_drs,
	lst_cdr_yr,
	lst_cdr_dat,
	cdrglob,
	lst_cog_stat_yr,
	lst_cog_stat_dat,
	lst_cog_stat,
	lst_cog_mem_yr,
	lst_cog_mem_dat,
	lst_cog_mem,
	lst_cog_lan_yr,
	lst_cog_lan_dat,
	lst_cog_lan,
	lst_cog_att_yr,
	lst_cog_att_dat,
	lst_cog_att,
	lst_cog_ex_yr,
	lst_cog_ex_dat,
	lst_cog_ex,
	lst_cog_vis_yr,
	lst_cog_vis_dat,
	lst_cog_vis,
	lst_dxn_yr,
	lst_dxn_dat,
	lst_dxn,
	lst_dx_yr,
	lst_dx_dat,
	mcimem,
	mcilan,
	mciatt,
	mciex,
	mcivis
`

var subjectCogOrderByClause = `ORDER BY A.id`

var subjectCognitiveQueryAll = fmt.Sprintf("%s\nFROM %s AS A\nLEFT JOIN %s AS B\n%s", subjectCogSelectClause, subjectTablename, subjectScreenTableName, subjectCogOrderByClause)
var subjectCognitiveQueryByID = fmt.Sprintf("%s\nFROM %s AS A\nLEFT JOIN %s AS B\nWHERE id = $1\n%s", subjectCogSelectClause, subjectTablename, subjectScreenTableName, subjectCogOrderByClause)
var subjectCognitiveQueryLimit = fmt.Sprintf("%s\nFROM %s AS A\nLEFT JOIN %s AS B\nWHERE id > $1\n%s\nLIMIT $2", subjectCogSelectClause, subjectTablename, subjectScreenTableName, subjectCogOrderByClause)

var subjectCognitiveQueryCount = fmt.Sprintf(`
SELECT 
(select count(id) from %s)
+
(select count(id) from %s)
`, subjectTablename, subjectScreenTableName)

type SubjectCognitiveClient struct {
	DBClient domain.DBAccessor
}

func (s SubjectCognitiveClient) Create(subjectCognitive domain.SubjectCognitive) (int64, error) {
	var id int64
	tx := s.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, subjectCognitive)
	if err != nil {
		return -1, fmt.Errorf("subjectCognitiveClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, subjectCognitive); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return -1, fmt.Errorf("subjectCognitiveClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return -1, fmt.Errorf("subjectCognitiveClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("subjectCognitiveClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

// ReadBySubjectID implements domain.SubjectCognitiveAccessor.
// Return SubjectCognitive entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (s SubjectCognitiveClient) ReadByID(id int64) ([]domain.SubjectCognitive, error) {
	subjectCognitive := []domain.SubjectCognitive{}

	err := s.DBClient.DB().Select(&subjectCognitive, subjectCognitiveQueryByID, id)

	return subjectCognitive, err
}

// ReadAll implements domain.SubjectCognitiveAccessor.
// Return list of all SubjectCognitives currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (s SubjectCognitiveClient) ReadAll() ([]domain.SubjectCognitive, error) {
	subjectCogs := []domain.SubjectCognitive{}

	if err := s.DBClient.DB().Select(&subjectCogs, subjectCognitiveQueryAll); err != nil {
		return make([]domain.SubjectCognitive, 0), err
	}

	return subjectCogs, nil
}

// ReadRange implements domain.SubjectCognitiveAccessor.
// Return a range of SubjectCognitives entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned SubjectCognitive as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (s SubjectCognitiveClient) ReadRange(offset int64, limit int64) ([]domain.SubjectCognitive, int64, error) {
	subjectCogs := []domain.SubjectCognitive{}
	var count int64

	if err := s.DBClient.DB().Get(&count, subjectCognitiveQueryCount); err != nil {
		return subjectCogs, count, err
	}

	if limit == 0 {
		subjectCognitives, err := s.ReadAll()
		if err != nil {
			return subjectCognitives, count, err
		}

		return subjectCogs, count, nil
	}

	if err := s.DBClient.DB().Select(&subjectCogs, subjectCognitiveQueryLimit, offset, limit); err != nil {
		return make([]domain.SubjectCognitive, 0), count, err
	}

	return subjectCogs, count, nil
}

// DeleteAll implements domain.SubjectCognitiveAccessor.
// Delete all rows from subject table
// Return error if TRUNCATE operation is unsuccessful.
func (s SubjectCognitiveClient) DeleteAll() error {
	return s.DBClient.DeleteAll(subjectTablename)
}

func NewSubjectCognitiveClient(msc domain.DBAccessor) domain.SubjectCognitiveAccessor {
	return SubjectCognitiveClient{
		DBClient: msc,
	}
}
