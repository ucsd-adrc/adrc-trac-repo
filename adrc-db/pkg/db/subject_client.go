package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectTablename = `tbl_subject`
const recruitmentTableName = `tbl_recruitment`

const subjectSelectClause = `
select
	A.id as id,
	A.create_date,
	A.create_by,
	COALESCE(A.regtry_id, 0) as regtry_id,
	A.first_name,
	A.middle_name,
	A.last_name,
	A.initials,
	COALESCE((B.exclude_all_protocols = true), false) as recruitment_exclude_all_protocols,
	B.exclude_all_date                           as recruitment_exclude_all_date,
	COALESCE(B.exclude_all_reason, '')            as recruitment_exclude_all_reason,
	COALESCE(B.referral_source_id, 0)             as recruitment_referral_source_id,
	COALESCE((B.referral_is_nonprof = true), false) as  recruitment_referral_is_nonprof,
	COALESCE(B.facilitating_program_id, 0)        as recruitment_facilitating_program_id,
    B.initial_contact_date                        as recruitment_initial_contact_date,
	COALESCE(B.referral_comments, '')             as recruitment_referral_comments,
	COALESCE(B.comments, '')                      as recruitment_comments,
	B.med_record_packet_mailed_date_1 AS med_record_packet_mailed_date_1,
	B.med_record_packet_mailed_date_2 AS med_record_poacket_mailed_date_2,
    B.med_record_signed_auth_receive_date as med_record_signed_auth_receive_date,
	B.med_record_permission_receive_date AS med_record_permission_receive_date,
	B.med_record_enrollment_status_send_date AS med_record_enrollment_status_send_date`
const subjectOrderByClause = `order by A.id`

var subjectJoinClause = fmt.Sprintf("left join %s as B on A.id = B.subject_id", recruitmentTableName)
var subjectQueryAll = fmt.Sprintf("%s\nFROM %s as A\n%s\n%s", subjectSelectClause, subjectTablename, subjectJoinClause, subjectOrderByClause)
var subjectQueryByID = fmt.Sprintf("%s\nFROM %s as A\n%s\nWHERE A.id = $1\n%s", subjectSelectClause, subjectTablename, subjectJoinClause, subjectOrderByClause)
var subjectQueryLimit = fmt.Sprintf("%s\nFROM %s as A\n%s\nWHERE A.id > $1\n%s\nLIMIT $2", subjectSelectClause, subjectTablename, subjectJoinClause, subjectOrderByClause)
var subjectQueryCount = fmt.Sprintf(`
SELECT count(id)
  FROM %s
`, subjectTablename)

type subjectClient struct {
	DBClient domain.DBAccessor
}

func NewSubjectClient(msc domain.DBAccessor) domain.SubjectAccessor {
	return subjectClient{
		DBClient: msc,
	}
}

// TODO
// Create implements domain.SubjectAccessor.
// Return ID of Subject inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (s subjectClient) Create(subject domain.Subject) (int64, error) {
	query := CreateInsertQuery(subjectTablename, subject)
	tx := s.DBClient.DB().MustBegin()

	res, err := tx.NamedExec(query, subject)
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

// Need to test
// DeleteByID implements domain.SubjectAccessor.
// DeleteByID entry from subject table by ID.
// Return error if deletion is unsuccessful.
func (s subjectClient) DeleteByID(id int64) error {
	return s.DBClient.DeleteByID(id, subjectTablename)
}

// DeleteAll implements domain.SubjectAccessor.
// Delete all rows from subject table
// Return error if TRUNCATE operation is unsuccessful.
func (s subjectClient) DeleteAll() error {
	return s.DBClient.DeleteAll(subjectTablename)
}

// ReadAll implements domain.SubjectAccessor.
// Return list of all Subjects currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (s subjectClient) ReadAll() ([]domain.Subject, error) {
	subjects := []domain.Subject{}

	if err := s.DBClient.DB().Select(&subjects, subjectQueryAll); err != nil {
		return make([]domain.Subject, 0), err
	}

	return subjects, nil
}

// ReadByID implements domain.SubjectAccessor.
// Return Subject entry from table by ID.
// Return error if query is unsuccessful.
func (s subjectClient) ReadByID(id int64) (domain.Subject, error) {
	subject := domain.Subject{}

	err := s.DBClient.DB().Get(&subject, subjectQueryByID, id)

	return subject, err
}

// ReadRange implements domain.SubjectAccessor.
// Return a range of Subject entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned subject as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (s subjectClient) ReadRange(offset int64, limit int64) ([]domain.Subject, int64, error) {
	subjects := []domain.Subject{}
	var count int64

	if err := s.DBClient.DB().Get(&count, subjectQueryCount); err != nil {
		return subjects, count, err
	}

	if limit == 0 {
		subjects, err := s.ReadAll()
		if err != nil {
			return subjects, count, err
		}

		return subjects, count, nil
	}

	if err := s.DBClient.DB().Select(&subjects, subjectQueryLimit, offset, limit); err != nil {
		return make([]domain.Subject, 0), count, err
	}

	return subjects, count, nil
}

// TODO
// Update implements domain.SubjectAccessor.
// Return modified entry for Subject entry updated in table.
// Return error upon encountering any failure in query.
func (s subjectClient) Update(id int64, subject domain.Subject, fields []string) (domain.Subject, error) {
	if len(fields) == 0 {
		return s.ReadByID(id)
	}

	query := CreateUpdateQuery(subjectTablename, subject, fields)
	tx := s.DBClient.DB().MustBegin()

	emptySubject := domain.Subject{}

	subject.ID = id
	if _, err := tx.NamedExec(query, subject); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptySubject, fmt.Errorf("UPDATE critical error on subject! Unable to rolback, error: %s", rollbackErr)
		}
		return emptySubject, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", subjectTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptySubject, fmt.Errorf("UPDATE failure on subject! Unable to complete transactions, error: %s", commitErr)
	}

	return s.ReadByID(subject.ID)
}
