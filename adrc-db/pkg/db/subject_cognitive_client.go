package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectCogTableName = `tbl_subject_cognitive`

const subjectCogSelectClause = `
SELECT 
	id,
	create_date,
	create_by,
	COALESCE(contact_memory_prob_onset_yr, '') AS contact_memory_prob_onset_yr,
	COALESCE(contact_dx, '') AS contact_dx,
	COALESCE(contact_diagnosis_date, '') AS contact_diagnosis_date,
	COALESCE(contact_dx_source, '') AS contact_dx_source,
	COALESCE(ms_brainscan, '') AS ms_brainscan,
	COALESCE(ms_brainscan_type, '') AS ms_brainscan_type,
	COALESCE(ms_brainscan_date, '') AS ms_brainscan_date ,
	COALESCE(cont_memprob_desc, '') AS cont_memprob_desc,
	COALESCE(mmse, 0) AS mmse, 
	mmse_date,
	COALESCE(mmse_comment, '') AS mmse_comment,
	COALESCE(moca, 0) as moca,
	mocadate,
	COALESCE(moca_comment, '') as moca_comment,
	COALESCE(drs, 0) AS drs,
	drs_date,
	COALESCE(drs_comment, '') AS drs_comment,
	COALESCE(ms_day_date, '') AS ms_day_date,
	COALESCE(ms_day_category, '') AS ms_day_category ,
	COALESCE(ms_day_wms_r_immediate_recall_a, '') AS ms_day_wms_r_immediate_recall_a ,
	COALESCE(ms_day_wms_r_delayed_recall_a, '') AS ms_day_wms_r_delayed_recall_a ,
	COALESCE(moca_visual, 0) AS  moca_visual,
	COALESCE(moca_naming, 0) AS moca_naming,
	COALESCE(moca_digit, 0) AS moca_digit,
	COALESCE(moca_vigilance, 0) AS moca_vigilance,
	COALESCE(moca_subtract, 0) AS moca_subtract,
	COALESCE(moca_repetition, 0) AS moca_repetition,
	COALESCE(moca_fluency, 0) AS moca_fluency,
	COALESCE(moca_abstract, 0) AS moca_abstract,
	COALESCE(moca_recall, 0) AS moca_recall,
	COALESCE(moca_recall_cue_cat, 0) AS moca_recall_cue_cat,
	COALESCE(moca_recall_cue_choice, 0) AS moca_recall_cue_choice,
	COALESCE(moca_orient, 0) AS moca_orient,
	COALESCE(ms_day_self_assess_q1b, '') AS ms_day_self_assess_q1b , 
	COALESCE(ms_day_self_assess_q2b, '') AS ms_day_self_assess_q2b,
	COALESCE(ms_day_self_assess_q3b, '') AS ms_day_self_assess_q3b ,
	COALESCE(ms_day_self_assess_q4b, '') AS ms_day_self_assess_q4b ,
	COALESCE(ms_day_self_assess_q5b, '') AS ms_day_self_assess_q5b ,
	COALESCE(ms_day_self_assess_q6b, '') AS ms_day_self_assess_q6b ,
	COALESCE(ms_day_self_assess_q7, '') AS ms_day_self_assess_q7,
	COALESCE(ms_day_self_assess_q8, '') AS ms_day_self_assess_q8,
	COALESCE(ms_day_self_assess_q9, '') AS ms_day_self_assess_q9,
	COALESCE(ms_day_self_assess_q10, 0) AS ms_day_self_assess_q10,
	COALESCE(ms_day_self_assess_q11, '') AS ms_day_self_assess_q11,
	COALESCE(contact_memory_prob, '') AS contact_memory_prob ,
	COALESCE(cerad_trial1, 0) AS cerad_trial1 ,
	COALESCE(cerad_trial2, '') AS cerad_trial2 ,
	COALESCE(cerad_trial3, 0) AS cerad_trial3, 
	COALESCE(cerad_delay, 0) AS cerad_delay ,
	COALESCE(cerad_recog, 0) AS cerad_recog ,
	COALESCE(ms_day_mmse, 0) AS ms_day_mmse ,
	COALESCE(lstmocayr, '') AS lstmocayr,
	COALESCE(lstmocadat, '') AS lstmocadat ,
	COALESCE(lstmoca,  '') AS  lstmoca,
	COALESCE(lstmmsyr, 0) AS lstmmsyr ,                                  
	lstmmsdat,
	COALESCE(lstmms, 0) AS lstmms,
	COALESCE(lstdrsyr, 0) AS lstdrsyr ,
	COALESCE(lstdrs, 0) AS  lstdrs,
	COALESCE(lstcdryr, 0) AS lstcdryr,
	lstcdrdat,
	COALESCE(cdrglob, 0) AS cdrglob,
	COALESCE(lstcogstatyr, 0) AS lstcogstatyr ,
	lstcogstatdat,
	COALESCE(lstcogstat, 0) AS lstcogstat ,
	COALESCE(lstcogmemyr, 0) AS lstcogmemyr,
	lstcogmemdat,
	COALESCE(lstcogmem, 0) AS lstcogmem,
	COALESCE(lstcoglanyr, 0) AS lstcoglanyr ,
	lstcoglandat,
	COALESCE(lstcoglan, 0) AS lstcoglan,
	COALESCE(lstcogattyr, 0) AS lstcogattyr,
	lstcogattdat,
	COALESCE(lstcogatt, 0) AS lstcogatt,
	COALESCE(lstcogexyr, 0) AS  lstcogexyr,
	lstcogexdat,
	COALESCE(lstcogex, 0) AS lstcogex,
	COALESCE(lstcogvisyr, 0) AS lstcogvisyr,
	lstcogvisdat,
	COALESCE(lstcogvis, 0) AS lstcogvis,
	COALESCE(lstdxnyr, '') AS lstdxnyr ,
	COALESCE(lstdxndat, '') AS lstdxndat,
	COALESCE(lstdxn, '') AS lstdxn,
	COALESCE(lstdxyr, 0) AS lstdxyr,
	lstdxdat,
	COALESCE(mcimem, '') AS mcimem,
	COALESCE(mcilan, '') AS mcilan,  
	COALESCE(mciatt, '') AS mciatt, 
	COALESCE(mciex, '') AS mciex,
	COALESCE(mcivis, '') AS mcivis`

const subjectCogOrderByClause = `order by id`

var subjectCognitiveQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", subjectCogSelectClause, subjectCogTableName, subjectCogOrderByClause)
var subjectCognitiveQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", subjectCogSelectClause, subjectCogTableName, subjectCogOrderByClause)
var subjectCognitiveQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", subjectCogSelectClause, subjectCogTableName, subjectCogOrderByClause)

var subjectCognitiveQueryCount = fmt.Sprintf(`
SELECT COUNT(ID)
	FROM %s
`, subjectCogTableName)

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
	return s.DBClient.DeleteAll(subjectCogTableName)
}

func NewSubjectCognitiveClient(msc domain.DBAccessor) domain.SubjectCognitiveAccessor {
	return SubjectCognitiveClient{
		DBClient: msc,
	}
}
