package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const autopsyTablename = `tbl_autopsy`

const AutopsySelectClause = `
select
	id as id,
	COALESCE(regtry_id, 0) as regtry_id,
	first_name,
	middle_name,
	last_name,
	dob,
	COALESCE(demographic_sex_at_birth, '')			AS demographic_sex_at_birth,
	COALESCE(demographic_gender, '')				AS demographic_gender,
	dod`
const autopsyOrderByClause = `order by id`

var autopsyQueryAll = fmt.Sprintf("%s\nFROM %s\n%s", autopsySelectClause, autopsyTablename, autopsyOrderByClause)
var autopsyQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", autopsySelectClause, autopsyTablename, autopsyOrderByClause)
var autopsyQueryLimit = fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", autopsySelectClause, autopsyTablename, autopsyOrderByClause)
var autopsyQueryCount = fmt.Sprintf(`
SELECT count(id)
  FROM %s
`, autopsyTablename)

type autopsyClient struct {
	DBClient domain.DBAccessor
}

func NewAutopsyClient(msc domain.DBAccessor) domain.AutopsyAccessor {
	return autopsyClient{
		DBClient: msc,
	}
}

func (a autopsyClient) Create(autopsy domain.Autopsy) (int64, error) {
	var id int64
	tx := a.DBClient.DB().MustBegin()

	query := CreateInsertQuery(autopsyTablename, autopsy)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		return -1, fmt.Errorf("autopsyClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, autopsy); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return -1, fmt.Errorf("autopsyClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		return -1, fmt.Errorf("autopsyClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("autopsyClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

func (a autopsyClient) DeleteByID(id int64) error {
	return a.DBClient.DeleteByID(id, autopsyTablename)
}

func (a autopsyClient) DeleteAll() error {
	return a.DBClient.DeleteAll(autopsyTablename)
}

func (a autopsyClient) ReadAll() ([]domain.Autopsy, error) {
	autopsies := []domain.Autopsy{}

	if err := a.DBClient.DB().Select(&autopsies, autopsyQueryAll); err != nil {
		return make([]domain.Autopsy, 0), err
	}

	return autopsies, nil
}

func (a autopsyClient) ReadByID(id int64) (domain.Autopsy, error) {
	autopsy := domain.Autopsy{}

	err := a.DBClient.DB().Get(&autopsy, autopsyQueryByID, id)

	return autopsy, err
}

func (a autopsyClient) ReadRange(offset int64, limit int64) ([]domain.Autopsy, int64, error) {
	autopsies := []domain.Autopsy{}
	var count int64

	if err := a.DBClient.DB().Get(&count, autopsyQueryCount); err != nil {
		return autopsies, count, err
	}

	if limit == 0 {
		autopsies, err := a.ReadAll()
		if err != nil {
			return autopsies, count, err
		}

		return autopsies, count, nil
	}

	if err := a.DBClient.DB().Select(&autopsies, autopsyQueryLimit, offset, limit); err != nil {
		return make([]domain.Autopsy, 0), count, err
	}

	return autopsies, count, nil
}

func (a autopsyClient) Update(id int64, autopsy domain.Autopsy, fields []string) (domain.Autopsy, error) {
	if len(fields) == 0 {
		return a.ReadByID(id)
	}

	query := CreateUpdateQuery(autopsyTablename, autopsy, fields)
	tx := a.DBClient.DB().MustBegin()

	emptyAutopsy := domain.Autopsy{}

	autopsy.ID = id
	if _, err := tx.NamedExec(query, autopsy); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptyAutopsy, fmt.Errorf("UPDATE critical error on autopsy! Unable to rolback, error: %s", rollbackErr)
		}
		return emptyAutopsy, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", autopsyTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyAutopsy, fmt.Errorf("UPDATE failure on autopsy! Unable to complete transactions, error: %s", commitErr)
	}

	return a.ReadByID(autopsy.ID)
}
