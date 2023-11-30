package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectCogTablename = `adrc.tbl_subject_cognitive`

const subjectCogSelectClause = `
SELECT 
	id,
	create_date,
	create_by,
	contact_memory_prob_onset_yr,
	contact_dx,
	contact_dx_source,
	ms_brainscan,
	ms_brainscan_type,
	ms_brainscan_date,
	cont_MemProb_desc,
	mmse, 
	mmse_date,
	mmse_comment,
	MoCA,
	MoCAdate,
	moca_comment,
	drs,
	drs_date,
	drs_comment,
	ms_day_date,
	ms_day_category,
	ms_day_wms_r_immediate_recall_A,
	ms_day_wms_r_delayed_recall_A,
	MoCA_visual,
	MoCA_naming,
	MoCA_digit,
	MoCA_vigilance,
	MoCA_subtract,
	MoCA_repetition,
	MoCA_fluency,
	MoCA_abstract,
	MoCA_recall,
	MoCA_recall_cue_cat,
	MoCA_recall_cue_choice,
	MoCA_orient,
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
	CERAD_Trial1,
	CERAD_Trial2,
	CERAD_Trial3, 
	CERAD_Delay,
	CERAD_Recog,
	ms_day_mmse,
	LstMOCAYr,
	LstMOCAdat,
	LstMOCA,  
	LstMMSYr,                                  
	LstMMSdat,
	LstMMS,
	LstDRSYr,
	LstDRS,
	LstCDRYr,
	LstCDRdat,
	CDRGLOB,
	LstCOGSTATYr,
	LstCOGSTATdat,
	LstCOGSTAT,
	LstCOGMEMYr,
	LstCOGMEMdat,
	LstCOGMEM,
	LstCOGLANYr,
	LstCOGLANdat,
	LstCOGLAN,
	LstCOGATTYr,
	LstCOGATTdat,
	LstCOGATT,
	LstCOGEXYr,
	LstCOGEXdat,
	LstCOGEX,
	LstCOGVISYr,
	LstCOGVISdat,
	LstCOGVIS,
	LstDXNYr,
	LstDXNdat,
	LstDXN,
	LstDxYr,
	LstDXDAT,
	MCIMEM,
	MCILAN,  
	MCIATT,
	MCIEX,
	MCIVIS
`

const subjectCogOrderByClause = `ORDER BY id`

var subjectCognitiveQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", subjectCogSelectClause, subjectCogTablename, subjectCogOrderByClause)
var subjectCognitiveQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = ?\n%s", subjectCogSelectClause, subjectCogTablename, subjectCogOrderByClause)
var subjectCognitiveQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > ?\n%s\nLIMIT ?", subjectCogSelectClause, subjectCogTablename, subjectCogOrderByClause)

var subjectCognitiveQueryCount = fmt.Sprintf(`
	SELECT count(id)
		FROM %s
`, subjectCogSelectClause)

type subjectCognitiveClient struct {
	DBClient domain.DBAccessor
}

func (s subjectCognitiveClient) Create(subjectCognitive domain.SubjectCognitive) (int64, error) {
	query := CreateInsertQuery(subjectTablename, subjectCognitive)
	tx := s.DBClient.DB().MustBegin()

	res, err := tx.NamedExec(query, subjectCognitive)
	if err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return -1, fmt.Errorf("INSERT critical error on subject! Unable to rolback, error: %s", rollbackErr)
		}
		return -1, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", subjectTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("INSERT failure on subject! Unable to complete transactions, error: %s", commitErr)
	}

	id, err := res.LastInsertId()
	if err != nil {
		return -1, fmt.Errorf("error on %s detected. Failed to retrieve LastInsertID: %s", subjectTablename, err)
	}

	return id, nil
}

// ReadBySubjectID implements domain.SubjectCognitiveAccessor.
// Return SubjectCognitive entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (s subjectCognitiveClient) ReadByID(subjectCogId int64) ([]domain.SubjectCognitive, error) {
	records := []domain.SubjectCognitive{}

	err := s.DBClient.DB().Select(&records, subjectCognitiveQueryByID, subjectCogId)

	return records, err
}

// ReadAll implements domain.SubjectCognitiveAccessor.
// Return list of all SubjectCognitives currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (s subjectCognitiveClient) ReadAll() ([]domain.SubjectCognitive, error) {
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
func (s subjectCognitiveClient) ReadRange(offset int64, limit int64) ([]domain.SubjectCognitive, int64, error) {
	subjectCogs := []domain.SubjectCognitive{}
	var count int64

	if err := s.DBClient.DB().Get(&count, subjectCognitiveQueryCount); err != nil {
		return subjectCogs, count, err
	}

	if limit == 0 {
		protocols, err := s.ReadAll()
		if err != nil {
			return protocols, count, err
		}

		return subjectCogs, count, nil
	}

	if err := s.DBClient.DB().Select(&subjectCogs, subjectCognitiveQueryLimit, offset, limit); err != nil {
		return make([]domain.SubjectCognitive, 0), count, err
	}

	return subjectCogs, count, nil
}

func NewSubjectCognitiveClient(msc domain.DBAccessor) domain.SubjectCognitiveAccessor {
	return subjectCognitiveClient{
		DBClient: msc,
	}
}
