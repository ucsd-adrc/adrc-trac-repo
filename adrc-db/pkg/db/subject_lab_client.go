package db

import (
	"fmt"
	"reflect"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectLabTableName = `tbl_subject_lab`
const labMriTableName = `tbl_subject_lab_mri`
const labLpTableName = `tbl_subject_lab_lp`
const labPwvTableName = `tbl_subject_lab_pwv`
const labPetTableName = `tbl_subject_lab_amyloid`

const subjectLabSelectClause = `
SELECT
	id,
	create_date,
	create_by,
	subject_id, 
	protocol_id, 
`

var labMriSelectClause = fmt.Sprintf(`%s
	mri_date_scanned,
	mri_scanner_type        AS mri_scanner_type,
	mri_scanner_location    AS mri_scanner_location,
	vmri_analyzed           AS vmri_analyzed,
	mri_notes               AS mri_notes
`, subjectLabSelectClause)

var labLpSelectClause = fmt.Sprintf(`%s
	lp_date_scheduled       AS lp_date_scheduled,
	lp_date_extracted,
	lp_adrc_vis             AS lp_adrc_vis, 
	lp_ccs_extracted        AS lp_ccs_extracted,
	lp_csfid                AS lp_csfid,
	lp_analyzed             AS lp_analyzed,
	lp_date_ncrad_collected AS lp_date_ncrad_collected,
	lp_date_local_lab_sent  AS lp_date_local_lab_sent,
	lp_notes                AS lp_notes,
	lp_clinician            AS lp_clinician
`, subjectLabSelectClause)

var labPwvSelectClause = fmt.Sprintf(`%s
	pwv_date,
	pwv_adrcvis AS pwv_adrcvis,
	pwv_notes   AS pwv_notes
`, subjectLabSelectClause)

var labPetSelectClause = fmt.Sprintf(`%s
	pet_date_scanned,
	pet_image_type          AS pet_image_type,
	pet_scan_available      AS pet_scan_available,
	pet_analyzed            AS pet_analyzed,
	pet_notes               AS pet_notes,
	pet_tracer_type         AS pet_tracer_type
`, subjectLabSelectClause)

const subjectLabOrderByClause = `order by subject_id`

var subjectLabQueryCount = fmt.Sprintf(`
SELECT COUNT(ID)
	FROM %s
`, subjectLabTableName)

type SubjectLabClient[T domain.SubjectLabMri | domain.SubjectLabLp | domain.SubjectLabPet | domain.SubjectLabPwv] struct {
	DBClient domain.DBAccessor
}

func (s SubjectLabClient[T]) GetSubjectLabPtr(subjectLab *T) (*domain.SubjectLab, error) {
	value := reflect.ValueOf(subjectLab).Elem()
	subjectLabPtr, ok := value.FieldByName("SubjectLab").Addr().Interface().(*domain.SubjectLab)
	if !ok {
		return &domain.SubjectLab{}, fmt.Errorf("subjectLabClient.GetID failed to cast to SubjectLab: %T", subjectLab)
	}
	return subjectLabPtr, nil
}

func (s SubjectLabClient[T]) Create(subjectLab T) (int64, error) {
	var id int64
	tx := s.DBClient.DB().MustBegin()

	subjectLabPtr, err := s.GetSubjectLabPtr(&subjectLab)
	if err != nil {
		return -1, fmt.Errorf("subjectLabClient.Create failed while calling GetID: %s", err)
	}
	fmt.Printf("%d", subjectLabPtr.SubjectID)

	/*var tableName string

	switch reflect.TypeOf([]T{}).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		tableName = labPetTableName
	}*/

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

	/*query := CreateInsertQuery(tableName, subjectLab)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		return -1, fmt.Errorf("subjectLabClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, subjectLab); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return -1, fmt.Errorf("subjectLabClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		return -1, fmt.Errorf("subjectLabClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
	}*/

	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("subjectLabClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

// ReadByID implements domain.SubjectLabAccessor.
// Return SubjectCognitive entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (s SubjectLabClient[T]) ReadBySubjectID(id int64) ([]T, error) {
	subjectLab := []T{}

	var selectClause, tableName string
	switch reflect.TypeOf(subjectLab).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		selectClause = labMriSelectClause
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		selectClause = labLpSelectClause
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		selectClause = labPwvSelectClause
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		selectClause = labPetSelectClause
		tableName = labPetTableName
	}

	query := fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", selectClause, tableName, subjectLabOrderByClause)

	err := s.DBClient.DB().Select(&subjectLab, query, id)

	return subjectLab, err
}

// ReadAll implements domain.SubjectCognitiveAccessor.
// Return list of all SubjectCognitives currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (s SubjectLabClient[T]) ReadAll() ([]T, error) {
	subjectLabs := []T{}

	var selectClause, tableName string

	switch reflect.TypeOf(subjectLabs).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		selectClause = labMriSelectClause
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		selectClause = labLpSelectClause
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		selectClause = labPwvSelectClause
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		selectClause = labPetSelectClause
		tableName = labPetTableName
	}

	queryAll := fmt.Sprintf("%s\nFROM %s\n%s", selectClause, tableName, subjectLabOrderByClause)

	if err := s.DBClient.DB().Select(&subjectLabs, queryAll); err != nil {
		return make([]T, 0), err
	}

	return subjectLabs, nil
}

// ReadRange implements domain.SubjectLabAccessor.
// Return a range of SubjectCognitives entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned SubjectCognitive as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (s SubjectLabClient[T]) ReadRange(offset int64, limit int64) ([]T, int64, error) {
	subjectLabs := []T{}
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

	var selectClause, tableName string

	switch reflect.TypeOf(subjectLabs).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		selectClause = labMriSelectClause
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		selectClause = labLpSelectClause
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		selectClause = labPwvSelectClause
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		selectClause = labPetSelectClause
		tableName = labPetTableName
	}

	subjectLabQueryLimit := fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", selectClause, tableName, subjectLabOrderByClause)

	if err := s.DBClient.DB().Select(&subjectLabs, subjectLabQueryLimit, offset, limit); err != nil {
		return make([]T, 0), count, err
	}

	return subjectLabs, count, nil
}

// DeleteAll implements domain.SubjectCognitiveAccessor.
// Delete all rows from subject table
// Return error if TRUNCATE operation is unsuccessful.
func (s SubjectLabClient[T]) DeleteAll() error {
	var tableName string

	switch reflect.TypeOf([]T{}).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		tableName = labPetTableName
	}

	return s.DBClient.DeleteAll(tableName)
}

// readByID utility function for Update function.
// Return SubjectLab entry from table by ID.
func (s SubjectLabClient[T]) readByID(id int64) (T, error) {
	var subjectLab T

	var selectClause, tableName string
	switch reflect.TypeOf([]T{subjectLab}).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		selectClause = labMriSelectClause
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		selectClause = labLpSelectClause
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		selectClause = labPwvSelectClause
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		selectClause = labPetSelectClause
		tableName = labPetTableName
	}

	query := fmt.Sprintf("%s\nFROM %s\nWHERE id = $1", selectClause, tableName)

	err := s.DBClient.DB().Get(&subjectLab, query, id)

	return subjectLab, err
}

func (client SubjectLabClient[T]) Update(id int64, subjectLab *T, fields []string) (T, error) {
	var tableName string
	var emptySubjectLab T

	switch reflect.TypeOf([]T{}).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		tableName = labPetTableName
	}

	if len(fields) == 0 {
		return client.readByID(id)
	}

	query := CreateUpdateQuery(tableName, subjectLab, fields)
	tx := client.DBClient.DB().MustBegin()

	subjectLabPtr, err := client.GetSubjectLabPtr(subjectLab)
	if err != nil {
		return emptySubjectLab, fmt.Errorf("subjectLabClient.Update failed while calling GetID: %s", err)
	}

	subjectLabPtr.ID = id
	if _, err := tx.NamedExec(query, subjectLab); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptySubjectLab, fmt.Errorf("UPDATE critical error on subjectLab! Unable to rolback, error: %s", rollbackErr)
		}
		return emptySubjectLab, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", tableName, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptySubjectLab, fmt.Errorf("UPDATE failure on subjectLab! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id)
}

// Need to test
// DeleteByID implements domain.SubjectLabAccessor.
// DeleteByID entry from SubjectLab table by ID.
// Return error if deletion is unsuccessful.
func (client SubjectLabClient[T]) DeleteByID(id int64) error {
	var tableName string
	switch reflect.TypeOf([]T{}).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		tableName = labPetTableName
	}
	return client.DBClient.DeleteByID(id, tableName)
}

func NewSubjectLabClient[T domain.SubjectLabMri | domain.SubjectLabLp | domain.SubjectLabPet | domain.SubjectLabPwv](msc domain.DBAccessor) domain.SubjectLabAccessor[T] {
	return SubjectLabClient[T]{
		DBClient: msc,
	}
}
