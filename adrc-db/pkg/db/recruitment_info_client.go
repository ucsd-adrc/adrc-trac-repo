package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const recruitmentInfoTablename = `tbl_recruitmentInfo`

const recruitmentInfoSelectClause = `
select
    COALESCE((exclude_all_protocols = true), false) AS exclude_all_protocols,
    exclude_all_date                                AS exclude_all_date,
    COALESCE(exclude_all_reason, '')                AS exclude_all_reason,
    COALESCE(referral_source_id, 0)                 AS referral_source_id,
    COALESCE((referral_is_nonprof = true), false)   AS  referral_is_nonprof,
    COALESCE(facilitating_program_id, 0)            AS facilitating_program_id,
    initial_contact_date                            AS initial_contact_date,
    COALESCE(referral_comments, '')                 AS referral_comments,
    COALESCE(comments, '')                          AS comments,
    med_record_packet_mailed_date_1                 AS med_record_packet_mailed_date_1,
    med_record_packet_mailed_date_2                 AS med_record_poacket_mailed_date_2,
    med_record_signed_auth_receive_date             AS med_record_signed_auth_receive_date,
    med_record_permission_receive_date              AS med_record_permission_receive_date,
    med_record_enrollment_status_send_date          AS med_record_enrollment_status_send_date`
const recruitmentInfoOrderByClause = `order by id`

var recruitmentInfoQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", recruitmentInfoSelectClause, recruitmentInfoTablename, recruitmentInfoOrderByClause)
var recruitmentInfoQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", recruitmentInfoSelectClause, recruitmentInfoTablename, recruitmentInfoOrderByClause)
var recruitmentInfoQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", recruitmentInfoSelectClause, recruitmentInfoTablename, recruitmentInfoOrderByClause)
var recruitmentInfoQueryCount = fmt.Sprintf(`
SELECT count(id)
  FROM %s
`, recruitmentInfoTablename)

type recruitmentInfoClient struct {
	DBClient domain.DBAccessor
}

func NewRecruitmentInfoClient(msc domain.DBAccessor) domain.RecruitmentInfoAccessor {
	return recruitmentInfoClient{
		DBClient: msc,
	}
}

// TODO
// Create implements domain.RecruitmentInfoAccessor.
// Return ID of RecruitmentInfo inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (s recruitmentInfoClient) Create(recruitmentInfo domain.RecruitmentInfo) (int64, error) {
	var id int64
	tx := s.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, recruitmentInfo)
	if err != nil {
		return -1, fmt.Errorf("recruitmentInfoClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, recruitmentInfo); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return -1, fmt.Errorf("recruitmentInfoClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return -1, fmt.Errorf("recruitmentInfoClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("recruitmentInfoClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

// Need to test
// DeleteByID implements domain.RecruitmentInfoAccessor.
// DeleteByID entry from recruitmentInfo table by ID.
// Return error if deletion is unsuccessful.
func (s recruitmentInfoClient) DeleteByID(id int64) error {
	return s.DBClient.DeleteByID(id, recruitmentInfoTablename)
}

// DeleteAll implements domain.RecruitmentInfoAccessor.
// Delete all rows from recruitmentInfo table
// Return error if TRUNCATE operation is unsuccessful.
func (s recruitmentInfoClient) DeleteAll() error {
	return s.DBClient.DeleteAll(recruitmentInfoTablename)
}

// ReadAll implements domain.RecruitmentInfoAccessor.
// Return list of all RecruitmentInfos currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (s recruitmentInfoClient) ReadAll() ([]domain.RecruitmentInfo, error) {
	recruitmentInfos := []domain.RecruitmentInfo{}

	if err := s.DBClient.DB().Select(&recruitmentInfos, recruitmentInfoQueryAll); err != nil {
		return make([]domain.RecruitmentInfo, 0), err
	}

	return recruitmentInfos, nil
}

// ReadByID implements domain.RecruitmentInfoAccessor.
// Return RecruitmentInfo entry from table by ID.
// Return error if query is unsuccessful.
func (s recruitmentInfoClient) ReadByID(id int64) (domain.RecruitmentInfo, error) {
	recruitmentInfo := domain.RecruitmentInfo{}

	err := s.DBClient.DB().Get(&recruitmentInfo, recruitmentInfoQueryByID, id)

	return recruitmentInfo, err
}

// ReadRange implements domain.RecruitmentInfoAccessor.
// Return a range of RecruitmentInfo entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned recruitmentInfo as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (s recruitmentInfoClient) ReadRange(offset int64, limit int64) ([]domain.RecruitmentInfo, int64, error) {
	recruitmentInfos := []domain.RecruitmentInfo{}
	var count int64

	if err := s.DBClient.DB().Get(&count, recruitmentInfoQueryCount); err != nil {
		return recruitmentInfos, count, err
	}

	if limit == 0 {
		recruitmentInfos, err := s.ReadAll()
		if err != nil {
			return recruitmentInfos, count, err
		}

		return recruitmentInfos, count, nil
	}

	if err := s.DBClient.DB().Select(&recruitmentInfos, recruitmentInfoQueryLimit, offset, limit); err != nil {
		return make([]domain.RecruitmentInfo, 0), count, err
	}

	return recruitmentInfos, count, nil
}

// TODO
// Update implements domain.RecruitmentInfoAccessor.
// Return modified entry for RecruitmentInfo entry updated in table.
// Return error upon encountering any failure in query.
func (s recruitmentInfoClient) Update(id int64, recruitmentInfo domain.RecruitmentInfo, fields []string) (domain.RecruitmentInfo, error) {
	if len(fields) == 0 {
		return s.ReadByID(id)
	}

	query := CreateUpdateQuery(recruitmentInfoTablename, recruitmentInfo, fields)
	tx := s.DBClient.DB().MustBegin()

	emptyRecruitmentInfo := domain.RecruitmentInfo{}

	recruitmentInfo.ID = id
	if _, err := tx.NamedExec(query, recruitmentInfo); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptyRecruitmentInfo, fmt.Errorf("UPDATE critical error on recruitmentInfo! Unable to rolback, error: %s", rollbackErr)
		}
		return emptyRecruitmentInfo, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", recruitmentInfoTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyRecruitmentInfo, fmt.Errorf("UPDATE failure on recruitmentInfo! Unable to complete transactions, error: %s", commitErr)
	}

	return s.ReadByID(recruitmentInfo.ID)
}
