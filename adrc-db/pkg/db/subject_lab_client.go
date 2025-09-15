package db

import (
	"fmt"
	"log/slog"
	"reflect"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const subjectLabTableName = `tbl_subject_lab`
const labMriTableName = `tbl_subject_lab_mri`
const labLpTableName = `tbl_subject_lab_lp`
const labPwvTableName = `tbl_subject_lab_pwv`
const labPetTableName = `tbl_subject_lab_amyloid`
const labSkinTableName = `tbl_subject_lab_skin`

const subjectLabSelectClause = `
SELECT
	id,
	subject_id, 
	protocol_id, 
`

var labMriSelectClause = fmt.Sprintf(`%s
	scheduled_date,
	scan_available 			AS	scan_available,
	scanned_date,
	combo_scanner_type      AS combo_scanner_type,
	combo_scanner_location  AS combo_scanner_location,
	vmri_analyzed          	AS vmri_analyzed,
	notes               	AS notes
`, subjectLabSelectClause)

var labLpSelectClause = fmt.Sprintf(`%s
	scheduled_date       	AS scheduled_date,
	extracted_date,
	adrc_visit             	AS adrc_visit, 
	ccs_extracted        	AS ccs_extracted,
	csf_sid                	AS csf_sid,
	analyzed             	AS analyzed,
	ncrad_collected_date, 	
	ncrad_sent_date,
	local_lab_send_date,
	notes                	AS notes,
	clinician            	AS clinician
`, subjectLabSelectClause)

var labPwvSelectClause = fmt.Sprintf(`%s
	test_date,
	adrc_visit 				AS adrc_visit,
	notes   				AS notes
`, subjectLabSelectClause)

var labSkinSelectClause = fmt.Sprintf(`%s
	test_date,
	adrc_visit 				AS adrc_visit,
	notes   				AS notes
`, subjectLabSelectClause)

var labPetSelectClause = fmt.Sprintf(`%s
	scheduled_date,
	scanned_date,
	combo_pet_image_type    AS combo_pet_image_type,
	combo_scan_available    AS combo_scan_available,
	combo_scan_analyzed     AS combo_scan_analyzed,
	notes               	AS notes
`, subjectLabSelectClause)

var subjectLabQueryCount = fmt.Sprintf(`
SELECT COUNT(ID)
	FROM %s
`, subjectLabTableName)

type SubjectLabClient[T domain.SubjectLabMri | domain.SubjectLabLp | domain.SubjectLabPet | domain.SubjectLabPwv | domain.SubjectLabSkin] struct {
	DBClient domain.DBAccessor
}

func (s SubjectLabClient[T]) GetSubjectLabPtr(subjectLab *T) (*domain.SubjectLab, error) {
	logger.DBLogger.Info("Start", "service", "SubjectLabClient", "function", "SubjectLabClient.GetSubjectLabPtr")

	value := reflect.ValueOf(subjectLab).Elem()
	subjectLabPtr, ok := value.FieldByName("SubjectLab").Addr().Interface().(*domain.SubjectLab)
	if !ok {

		logger.DBLogger.Error(fmt.Sprintf("subjectLabClient.GetID failed to cast to SubjectLab: %T", subjectLab), "service", "SubjectLabClient", "function", "SubjectLabClient.GetSubjectLabPtr")

		return &domain.SubjectLab{}, fmt.Errorf("subjectLabClient.GetID failed to cast to SubjectLab: %T", subjectLab)
	}

	logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.GetSubjectLabPtr")

	return subjectLabPtr, nil
}

func (s SubjectLabClient[T]) Create(subjectLab T) (T, error) {
	logger.DBLogger.Info("Start", "service", "SubjectLabClient", "function", "SubjectLabClient.Create")

	var id int64
	var emptySubjectLab T
	tx := s.DBClient.DB().MustBegin()

	insertStmts, err := GenerateInsertStatements(*tx, subjectLab)
	if err != nil {
		logger.DBLogger.Error("Error on GenerateInsertStatements", "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Create")
		return emptySubjectLab, fmt.Errorf("subjectLabClient.Create GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range insertStmts {
		if err := namedStmt.Get(&id, subjectLab); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				logger.DBLogger.Error("Executing INSERT critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Create")

				return emptySubjectLab, fmt.Errorf("subjectLabClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			logger.DBLogger.Error("Executing INSERT error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Create")

			return emptySubjectLab, fmt.Errorf("subjectLabClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("Commit transaction error", "error", commitErr.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Create")

		return emptySubjectLab, fmt.Errorf("subjectLabClient.Create commit transaction error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.Create")

	return s.readByID(id)
}

// ReadByID implements domain.SubjectLabAccessor.
// Return SubjectCognitive entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (s SubjectLabClient[T]) ReadBySubjectID(id int64) ([]T, error) {
	logger.DBLogger.Info("Start", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadBySubjectID")

	subjectLab := []T{}

	var selectClause, tableName, orderByClause string
	switch reflect.TypeOf(subjectLab).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		selectClause = labMriSelectClause
		tableName = labMriTableName
		orderByClause = `ORDER BY scanned_date DESC`
	case reflect.TypeOf(domain.SubjectLabLp{}):
		selectClause = labLpSelectClause
		tableName = labLpTableName
		orderByClause = `ORDER BY extracted_date DESC`
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		selectClause = labPwvSelectClause
		tableName = labPwvTableName
		orderByClause = `ORDER BY test_date DESC`
	case reflect.TypeOf(domain.SubjectLabSkin{}):
		selectClause = labSkinSelectClause
		tableName = labSkinTableName
		orderByClause = `ORDER BY test_date DESC`
	case reflect.TypeOf(domain.SubjectLabPet{}):
		selectClause = labPetSelectClause
		tableName = labPetTableName
		orderByClause = `ORDER BY scanned_date DESC`
	}

	query := fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", selectClause, tableName, orderByClause)

	err := s.DBClient.DB().Select(&subjectLab, query, id)

	if err != nil {
		logger.DBLogger.Error("Error on SubjectLabClient.DBClient.DB().Select()", slog.Group(
			"params",
			"subjectLab", &subjectLab,
			"query", query,
			"id", id), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadBySubjectID")

	return subjectLab, err
}

// ReadAll implements domain.SubjectCognitiveAccessor.
// Return list of all SubjectCognitives currently in table.
// Return empty list with error upon encountering any failure in query or parsing results.
func (s SubjectLabClient[T]) ReadAll() ([]T, error) {
	logger.DBLogger.Info("Start", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadAll")

	subjectLabs := []T{}

	var selectClause, tableName, orderByClause string

	switch reflect.TypeOf(subjectLabs).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		selectClause = labMriSelectClause
		tableName = labMriTableName
		orderByClause = `ORDER BY scanned_date DESC`
	case reflect.TypeOf(domain.SubjectLabLp{}):
		selectClause = labLpSelectClause
		tableName = labLpTableName
		orderByClause = `ORDER BY extracted_date DESC`
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		selectClause = labPwvSelectClause
		tableName = labPwvTableName
		orderByClause = `ORDER BY test_date DESC`
	case reflect.TypeOf(domain.SubjectLabSkin{}):
		selectClause = labSkinSelectClause
		tableName = labSkinTableName
		orderByClause = `ORDER BY test_date DESC`
	case reflect.TypeOf(domain.SubjectLabPet{}):
		selectClause = labPetSelectClause
		tableName = labPetTableName
		orderByClause = `ORDER BY scanned_date DESC`
	}

	queryAll := fmt.Sprintf("%s\nFROM %s\n%s", selectClause, tableName, orderByClause)

	if err := s.DBClient.DB().Select(&subjectLabs, queryAll); err != nil {
		logger.DBLogger.Error("Error on SubjectLabClient.DBClient.DB().Select()", slog.Group(
			"params",
			"subjectLabs", &subjectLabs,
			"queryAll", queryAll), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.ReadAll")
		return make([]T, 0), err
	}

	logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadAll")
	return subjectLabs, nil
}

// ReadRange implements domain.SubjectLabAccessor.
// Return a range of SubjectCognitives entries from table by offset and limit.
// Return the total number of entries from table for pagination purposes.
// Client should use the id of last returned SubjectCognitive as offset for pagination purposes.
// Return empty list (total 0) with error upon encountering any failure in query or parsing results.
func (s SubjectLabClient[T]) ReadRange(offset int64, limit int64) ([]T, int64, error) {
	logger.DBLogger.Info("Start", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadRange")
	subjectLabs := []T{}
	var count int64

	if err := s.DBClient.DB().Get(&count, subjectLabQueryCount); err != nil {
		logger.DBLogger.Error("Error on SubjectLabClient.DBClient.DB().Get()", slog.Group(
			"params",
			"count", &count,
			"subjectLabQueryCount", subjectLabQueryCount), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadRange")

		return subjectLabs, count, err
	}

	if limit == 0 {
		subjectLabs, err := s.ReadAll()
		if err != nil {
			logger.DBLogger.Error("Error on SubjectLabClient.ReadAll()", "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.ReadRange")
			logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadRange")

			return subjectLabs, count, err
		}
		logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadRange")
		return subjectLabs, count, nil
	}

	var selectClause, tableName, orderByClause string

	switch reflect.TypeOf(subjectLabs).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		selectClause = labMriSelectClause
		tableName = labMriTableName
		orderByClause = `ORDER BY scanned_date DESC`
	case reflect.TypeOf(domain.SubjectLabLp{}):
		selectClause = labLpSelectClause
		tableName = labLpTableName
		orderByClause = `ORDER BY extracted_date DESC`
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		selectClause = labPwvSelectClause
		tableName = labPwvTableName
		orderByClause = `ORDER BY test_date DESC`
	case reflect.TypeOf(domain.SubjectLabSkin{}):
		selectClause = labSkinSelectClause
		tableName = labSkinTableName
		orderByClause = `ORDER BY test_date DESC`
	case reflect.TypeOf(domain.SubjectLabPet{}):
		selectClause = labPetSelectClause
		tableName = labPetTableName
		orderByClause = `ORDER BY scanned_date DESC`
	}

	subjectLabQueryLimit := fmt.Sprintf("%s\nFROM %s\nWHERE id > $1\n%s\nLIMIT $2", selectClause, tableName, orderByClause)

	if err := s.DBClient.DB().Select(&subjectLabs, subjectLabQueryLimit, offset, limit); err != nil {
		logger.DBLogger.Error("Error on SubjectLabClient.DBClient.DB().Select()", slog.Group(
			"params",
			"subjectLabs", &subjectLabs,
			"subjectLabQueryLimit", subjectLabQueryLimit,
			"offset", offset,
			"limit", limit), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.ReadRange")
		logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadRange")

		return make([]T, 0), count, err
	}

	logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.ReadRange")
	return subjectLabs, count, nil
}

// DeleteAll implements domain.SubjectCognitiveAccessor.
// Delete all rows from subject table
// Return error if TRUNCATE operation is unsuccessful.
func (s SubjectLabClient[T]) DeleteAll() error {
	logger.DBLogger.Info("Start", "service", "SubjectLabClient", "function", "SubjectLabClient.DeleteAll")

	var tableName string

	switch reflect.TypeOf([]T{}).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabSkin{}):
		tableName = labSkinTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		tableName = labPetTableName
	}

	err := s.DBClient.DeleteAll(tableName)

	if err != nil {
		logger.DBLogger.Error("Error on SubjectLabClient.DBClient.DeleteAll()", slog.Group(
			"params",
			"tableName", tableName), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.DeleteAll")
	}

	logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.DeleteAll")

	return err
}

// readByID utility function for Update function.
// Return SubjectLab entry from table by ID.
func (s SubjectLabClient[T]) readByID(id int64) (T, error) {
	logger.DBLogger.Info("Start", "service", "SubjectLabClient", "function", "SubjectLabClient.readByID")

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
	case reflect.TypeOf(domain.SubjectLabSkin{}):
		selectClause = labSkinSelectClause
		tableName = labSkinTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		selectClause = labPetSelectClause
		tableName = labPetTableName
	}

	query := fmt.Sprintf("%s\nFROM %s\nWHERE id = $1", selectClause, tableName)

	err := s.DBClient.DB().Get(&subjectLab, query, id)

	if err != nil {
		logger.DBLogger.Error("Error on SubjectLabClient.DBClient.DB().Get()", slog.Group(
			"params",
			"subjectLab", &subjectLab,
			"query", query,
			"id", id), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.readByID")

	return subjectLab, err
}

func (client SubjectLabClient[T]) Update(id int64, subjectLab *T, fields []string) (T, error) {
	logger.DBLogger.Info("Start", "service", "SubjectLabClient", "function", "SubjectLabClient.Update")

	var tableName string
	var emptySubjectLab T

	switch reflect.TypeOf([]T{}).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabSkin{}):
		tableName = labSkinTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		tableName = labPetTableName
	}

	oldSubjectLab, err := client.readByID(id)
	if err != nil {
		logger.DBLogger.Error(fmt.Sprintf("Error on SubjectLabClient.readByID(), Issue looking up by id [%d] ", id), slog.Group(
			"params",
			"id", id), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Update")
		logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.Update")

		return emptySubjectLab, fmt.Errorf("SubjectLabClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.Update")

		return oldSubjectLab, err
	}

	query := CreateUpdateQuery(tableName, subjectLab, fields)
	tx := client.DBClient.DB().MustBegin()

	subjectLabPtr, err := client.GetSubjectLabPtr(subjectLab)
	if err != nil {
		logger.DBLogger.Error("Error on SubjectLabClient.GetSubjectLabPtr(), failed to get subject lab", slog.Group(
			"params",
			"subjectLab", subjectLab), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Update")
		logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.Update")

		return emptySubjectLab, fmt.Errorf("subjectLabClient.Update failed while calling GetSubjectLabPtr: %s", err)
	}
	fmt.Printf("%d", subjectLabPtr.SubjectID)

	oldSubjectLabPtr, err := client.GetSubjectLabPtr(&oldSubjectLab)
	if err != nil {
		logger.DBLogger.Error("Error on SubjectLabClient.GetSubjectLabPtr(), failed to get old subject lab", slog.Group(
			"params",
			"oldSubjectLab", &oldSubjectLab), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Update")
		logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.Update")

		return emptySubjectLab, fmt.Errorf("subjectLabClient.Update failed while calling GetSubjectLabPtr: %s", err)
	}
	fmt.Printf("%d", oldSubjectLabPtr.SubjectID)

	subjectLabPtr.ID = id
	subjectLabPtr.SubjectID = oldSubjectLabPtr.SubjectID
	if _, err := tx.NamedExec(query, subjectLab); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on subjectLab! Unable to rollback", "error", rollbackErr.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Update")
			logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.Update")

			return emptySubjectLab, fmt.Errorf("UPDATE critical error on subjectLab! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", tableName), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Update")
		logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.Update")

		return emptySubjectLab, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", tableName, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on subjectLab! Unable to complete transactions", "error", commitErr.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.Update")
		logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.Update")

		return emptySubjectLab, fmt.Errorf("UPDATE failure on subjectLab! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.Update")

	return client.readByID(id)
}

// Need to test
// DeleteByID implements domain.SubjectLabAccessor.
// DeleteByID entry from SubjectLab table by ID.
// Return error if deletion is unsuccessful.
func (client SubjectLabClient[T]) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "SubjectLabClient", "function", "SubjectLabClient.DeleteByID")

	var tableName string
	switch reflect.TypeOf([]T{}).Elem() {
	case reflect.TypeOf(domain.SubjectLabMri{}):
		tableName = labMriTableName
	case reflect.TypeOf(domain.SubjectLabLp{}):
		tableName = labLpTableName
	case reflect.TypeOf(domain.SubjectLabPwv{}):
		tableName = labPwvTableName
	case reflect.TypeOf(domain.SubjectLabSkin{}):
		tableName = labSkinTableName
	case reflect.TypeOf(domain.SubjectLabPet{}):
		tableName = labPetTableName
	}

	err := client.DBClient.DeleteByID(id, tableName)

	if err != nil {
		logger.DBLogger.Error("Error on SubjectLabClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"tableName", tableName), "error", err.Error(), "service", "SubjectLabClient", "function", "SubjectLabClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "SubjectLabClient", "function", "SubjectLabClient.DeleteByID")

	return err
}

func NewSubjectLabClient[T domain.SubjectLabMri | domain.SubjectLabLp | domain.SubjectLabPet | domain.SubjectLabPwv | domain.SubjectLabSkin](msc domain.DBAccessor) domain.SubjectLabAccessor[T] {
	return SubjectLabClient[T]{
		DBClient: msc,
	}
}
