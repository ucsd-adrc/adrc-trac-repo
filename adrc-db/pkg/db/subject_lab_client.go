package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectLabTableName = `tbl_subject_lab`

const subjectLabSelectClause = `
SELECT
	id,
	subject_rec_id, 
	create_date,
    create_by,
    COALESCE(lp_protocol_rec_id, 0) AS lp_protocol_rec_id,
    COALESCE(lp_date_scheduled, '') AS lp_date_scheduled,
    lp_date_extracted,
    COALESCE(lp_adrc_vis, 0) AS lp_adrc_vis, 
    COALESCE(lp_ccs_extracted, 0) AS lp_ccs_extracted,
    COALESCE(lp_csfid, '') AS lp_csfid,
    COALESCE(lp_analyzed, '') AS lp_analyzed,
    COALESCE(lp_date_ncrad_collected, '') AS lp_date_ncrad_collected ,
    COALESCE(lp_date_local_lab_sent, '') AS lp_date_local_lab_sent ,
    COALESCE(lp_notes, '') AS lp_notes,
    COALESCE(mri_protocol_rec_id, 0) AS mri_protocol_rec_id,
    mri_date_scanned,
    COALESCE(mri_scanner_type, '') AS mri_scanner_type,
    COALESCE(mri_scanner_location, '') AS mri_scanner_location,
    COALESCE(vmri_analyzed, 0) AS vmri_analyzed,
    COALESCE(mri_notes, '') AS mri_notes,
    COALESCE(pwv_protocol_rec_id, 0) AS pwv_protocol_rec_id,
    pwv_date,
    COALESCE(pwv_adrcvis, '') AS pwv_adrcvis,
    COALESCE(pwv_notes, '') AS pwv_notes,
    COALESCE(pet_protocol_rec_id, 0) AS pet_protocol_rec_id,
    COALESCE(pet_image_type, '') AS pet_image_type, 
    COALESCE(pet_scan_available, '') AS pet_scan_available`

const subjectLabOrderByClause = `order by id`

var subjectLabQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", subjectLabSelectClause, subjectLabTableName, subjectLabOrderByClause)
var subjectLabQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", subjectLabSelectClause, subjectLabTableName, subjectLabOrderByClause)
var subjectLabQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", subjectLabSelectClause, subjectLabTableName, subjectLabOrderByClause)

var subjectLabQueryCount = fmt.Sprintf(`
SELECT COUNT(ID)
	FROM %s
`, subjectLabTableName)

type SubjectLabClient struct {
	DBClient domain.DBAccessor
}

func (s SubjectLabClient) Create(subjectLab domain.SubjectLab) (int64, error) {
	var id int64
	tx := s.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, subjectLab)
	if err != nil {
		return -1, fmt.Errorf("subjectLabClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, subjectLab); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return -1, fmt.Errorf("subjectLabClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return -1, fmt.Errorf("subjectLabClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("subjectLabClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

// ReadByID implements domain.SubjectLabAccessor.
// Return SubjectCognitive entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (s SubjectLabClient) ReadByID(id int64) ([]domain.SubjectLab, error) {
	subjectLab := []domain.SubjectLab{}

	err := s.DBClient.DB().Select(&subjectLab, subjectLabQueryByID, id)

	return subjectLab, err
}

// ReadAll implements domain.SubjectCognitiveAccessor.
// Return list of all SubjectCognitives currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (s SubjectLabClient) ReadAll() ([]domain.SubjectLab, error) {
	subjectLabs := []domain.SubjectLab{}

	if err := s.DBClient.DB().Select(&subjectLabs, subjectLabQueryAll); err != nil {
		return make([]domain.SubjectLab, 0), err
	}

	return subjectLabs, nil
}

// ReadRange implements domain.SubjectLabAccessor.
// Return a range of SubjectCognitives entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned SubjectCognitive as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (s SubjectLabClient) ReadRange(offset int64, limit int64) ([]domain.SubjectLab, int64, error) {
	subjectLabs := []domain.SubjectLab{}
	var count int64

	if err := s.DBClient.DB().Get(&count, subjectLabQueryCount); err != nil {
		return subjectLabs, count, err
	}

	if limit == 0 {
		subjectLabs, err := s.ReadAll()
		if err != nil {
			return subjectLabs, count, err
		}

		return subjectLabs, count, nil
	}

	if err := s.DBClient.DB().Select(&subjectLabs, subjectLabQueryLimit, offset, limit); err != nil {
		return make([]domain.SubjectLab, 0), count, err
	}

	return subjectLabs, count, nil
}

// DeleteAll implements domain.SubjectCognitiveAccessor.
// Delete all rows from subject table
// Return error if TRUNCATE operation is unsuccessful.
func (s SubjectLabClient) DeleteAll() error {
	return s.DBClient.DeleteAll(subjectLabTableName)
}

func NewSubjectLabClient(msc domain.DBAccessor) domain.SubjectLabAccessor {
	return SubjectLabClient{
		DBClient: msc,
	}
}
