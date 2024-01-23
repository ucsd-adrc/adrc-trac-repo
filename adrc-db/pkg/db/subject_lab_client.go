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

var labMriSelectClause = fmt.Sprintf(`
	%s
	mri_date_scanned,
	COALESCE(mri_scanner_type, '')      AS mri_scanner_type,
	COALESCE(mri_scanner_location, '')  AS mri_scanner_location,
	COALESCE(vmri_analyzed, 0)          AS vmri_analyzed,
	COALESCE(mri_notes, '')             AS mri_notes
`, subjectLabSelectClause)

var labLpSelectClause = fmt.Sprintf(`
	%s
	COALESCE(lp_date_scheduled, '')         AS lp_date_scheduled,
	lp_date_extracted,
	COALESCE(lp_adrc_vis, 0)                AS lp_adrc_vis, 
	COALESCE(lp_ccs_extracted, 0)           AS lp_ccs_extracted,
	COALESCE(lp_csfid, '')                  AS lp_csfid,
	COALESCE(lp_analyzed, '')               AS lp_analyzed,
	COALESCE(lp_date_ncrad_collected, '')   AS lp_date_ncrad_collected,
	COALESCE(lp_date_local_lab_sent, '')    AS lp_date_local_lab_sent,
	COALESCE(lp_notes, '')                  AS lp_notes,
	COALESCE(lp_clinician, '')              AS lp_clinician
`, subjectLabSelectClause)

var labPwvSelectClause = fmt.Sprintf(`
	%s
	pwv_date,
	COALESCE(pwv_adrcvis, '') AS pwv_adrcvis,
	COALESCE(pwv_notes, '')   AS pwv_notes
`, subjectLabSelectClause)

var labPetSelectClause = fmt.Sprintf(`
	%s
	pet_date_scanned,
	COALESCE(pet_image_type, '')        AS pet_image_type,
	COALESCE(pet_scan_available, '')    AS pet_scan_available,
	COALESCE(pet_analyzed)              AS pet_analyzed,
	COALESCE(pet_notes)                 AS pet_notes,
	COALESCE(pet_tracer_type)           AS pet_tracer_type
`, subjectLabSelectClause)

const subjectLabOrderByClause = `order by subject_id`

var subjectLabQueryCount = fmt.Sprintf(`
SELECT COUNT(ID)
	FROM %s
`, subjectLabTableName)

type SubjectLabClient[T domain.SubjectLabMri | domain.SubjectLabLp | domain.SubjectLabPet | domain.SubjectLabPwv] struct {
	DBClient domain.DBAccessor
}

func (s SubjectLabClient[T]) GetID(subjectLab T) (int64, error) {
	value := reflect.ValueOf(subjectLab)
	subjectLabPtr, ok := value.FieldByName("SubjectLab").Interface().(*domain.SubjectLab)
	if !ok {
		return -1, fmt.Errorf("subjectLabClient.GetID failed to cast to SubjectLab: %T", subjectLab)
	}
	return subjectLabPtr.ID, nil
}

func (s SubjectLabClient[T]) Create(subjectLab T) (int64, error) {
	var id int64
	tx := s.DBClient.DB().MustBegin()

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

	query := CreateInsertQuery(tableName, subjectLab)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		return -1, fmt.Errorf("subjectLabClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, subjectLab); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return -1, fmt.Errorf("subjectLabClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		return -1, fmt.Errorf("subjectLabClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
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

func NewSubjectLabClient[T domain.SubjectLabMri | domain.SubjectLabLp | domain.SubjectLabPet | domain.SubjectLabPwv](msc domain.DBAccessor) domain.SubjectLabAccessor[T] {
	return SubjectLabClient[T]{
		DBClient: msc,
	}
}
