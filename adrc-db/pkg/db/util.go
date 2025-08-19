// Hosts utility functions.
package db

import (
	"fmt"
	"log"
	"log/slog"
	"os"
	"reflect"
	"slices"
	"strings"

	"github.com/jmoiron/sqlx"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/env"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/pgclient"
)

// "ORDER BY" clause ensures consistent ordering of retured data
const orderClause = `ORDER BY ID`

// Return an INSERT query into tableName with bindVars for each field in data.
// useful for NamedQueries.
func CreateInsertQuery(tableName string, data any) string {
	structTypes := reflect.TypeOf(data)
	structValues := reflect.ValueOf(data)

	var (
		fields   []string
		bindVars []string
	)

	for index := 0; index < structTypes.NumField(); index++ {
		tags := structTypes.Field(index).Tag
		dbTag := tags.Get("json")
		valTag := tags.Get("validate")
		if valTag == "isdefault" || (valTag == "omitempty" && structValues.Field(index).IsZero()) {
			continue
		}
		fields = append(fields, fmt.Sprintf("\"%s\"", dbTag))
		bindVars = append(bindVars, ":"+dbTag)
	}

	fieldList := strings.Join(fields, ",")
	bindVarList := strings.Join(bindVars, ",")
	return fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s) RETURNING id", tableName, fieldList, bindVarList)
}

// Return a slice of INSERT statements for each table name in data
// each INSERT query will have bindVars for each field in the corresponding table
func GenerateInsertStatements(tx sqlx.Tx, data any) ([]*sqlx.NamedStmt, error) {
	structTypes := reflect.TypeOf(data)
	structValues := reflect.ValueOf(data)

	var (
		tableFields = make(map[string][]string)
		statements  []*sqlx.NamedStmt
	)

	for index := 0; index < structTypes.NumField(); index++ {
		tags := structTypes.Field(index).Tag
		dbTag := tags.Get("json")
		tblTag := tags.Get("tbl")
		valTag := tags.Get("validate")
		if valTag == "isdefault" || (valTag == "omitempty" && structValues.Field(index).IsZero()) {
			continue
		}
		if tblTag != "" {
			tableFields[tblTag] = append(tableFields[tblTag], dbTag)
		}
	}

	for tableName, fields := range tableFields {
		fieldList := strings.Join(fields, ",")
		bindVarList := ":" + strings.Join(fields, ",:")
		query := fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s) RETURNING id", tableName, fieldList, bindVarList)
		stmt, err := tx.PrepareNamed(query)
		if err != nil {
			return nil, err
		}
		statements = append(statements, stmt)
	}

	return statements, nil
}

// Return an UPDATE query into tableName using passed in bindVars
// useful for NamedQueries
func CreateUpdateQuery(tableName string, data any, bindVars []string, optionals ...string) string {
	idBindVal := "id"
	idBindVar := "ID"

	var setVars []string

	for _, bindVar := range bindVars {
		setVars = append(setVars, fmt.Sprintf("%s=:%s", bindVar, bindVar))
	}

	if len(optionals) > 0 {
		idBindVal = optionals[0]
	}

	if len(optionals) > 1 {
		idBindVar = optionals[1]
	}

	setList := strings.Join(setVars, ",")
	return fmt.Sprintf(`UPDATE %s SET %s WHERE %s=:%s`, tableName, setList, idBindVar, idBindVal)
}

// Return a slice of UPDATE statements for each table name in data
// passed in bindVars will be used to select the fields to be included in each
// UPDATE statement in the corresponding table
func GenerateUpdateStatements(tx sqlx.Tx, data any, bindVars []string, idBindings map[string][]string) ([]*sqlx.NamedStmt, error) {
	structTypes := reflect.TypeOf(data)
	structValues := reflect.ValueOf(data)

	var (
		tableFields = make(map[string][]string)
		statements  []*sqlx.NamedStmt
	)

	for index := 0; index < structTypes.NumField(); index++ {
		tags := structTypes.Field(index).Tag
		dbTag := tags.Get("json")
		tblTag := tags.Get("tbl")
		valTag := tags.Get("validate")
		if valTag == "isdefault" || (valTag == "omitempty" && structValues.Field(index).IsZero()) {
			continue
		}
		if tblTag != "" && slices.Contains(bindVars, dbTag) {
			tableFields[tblTag] = append(tableFields[tblTag], dbTag)
		}
	}

	for tableName, fields := range tableFields {
		idBindVar := idBindings[tableName][0]
		idBindVal := idBindings[tableName][1]
		query := CreateUpdateQuery(tableName, data, fields, idBindVal, idBindVar)
		stmt, err := tx.PrepareNamed(query)
		if err != nil {
			return nil, err
		}
		statements = append(statements, stmt)
	}

	return statements, nil
}

// helper to generate "WHERE" clause
func generateWhereClause(idBindings [][]string) string {
	whereVars := []string{}

	for _, idBinding := range idBindings {
		idBindVar, idBindVal := idBinding[0], idBinding[1]
		whereVars = append(whereVars, fmt.Sprintf("%s=:%s", idBindVar, idBindVal))
	}

	return strings.Join(whereVars, " AND ")
}

// Process multi table "INSERT"
// Will only INSERT for one table, the rest should be simple UPDATEs
// Return the ID of the newly inserted entry
func ProcessMultiTableInsert(tx sqlx.Tx, data any, idBindings map[string][][]string, isPrimaryTable bool) (map[string]int64, error) {
	structTypes := reflect.TypeOf(data)
	structValues := reflect.ValueOf(data)

	var (
		tableFields     = make(map[string][]string)
		bindVarMappings = make(map[string]string)
		newIDMap        = make(map[string]int64)
	)

	for index := 0; index < structTypes.NumField(); index++ {
		tags := structTypes.Field(index).Tag

		fieldName := tags.Get("db")
		if reflect.ValueOf(fieldName).IsZero() {
			fieldName = tags.Get("json")
		}
		bindVarMappings[fieldName] = tags.Get("json")

		tblTag := tags.Get("tbl")
		valTag := tags.Get("validate")

		if valTag == "isdefault" || (valTag == "omitempty" && structValues.Field(index).IsZero()) {
			continue
		}
		if tblTag != "" {
			tableFields[tblTag] = append(tableFields[tblTag], fieldName)
		}
	}

	for tableName, fields := range tableFields {
		var isExisting bool

		idBinding := idBindings[tableName]
		idBindVar := idBinding[0][0]
		idBindVal := idBinding[0][1]

		whereClause := generateWhereClause(idBindings[tableName])

		query := fmt.Sprintf(`SELECT COUNT(*) > 0 FROM %s WHERE %s`, tableName, whereClause)
		stmt, err := tx.PrepareNamed(query)
		if err != nil {
			return nil, err
		}
		if err := stmt.Get(&isExisting, data); err != nil {
			return nil, err
		}

		if isExisting {
			var setVars []string
			for _, bindVar := range fields {
				bindVal := bindVarMappings[bindVar]
				setVars = append(setVars, fmt.Sprintf("%s=:%s", bindVar, bindVal))
			}
			setClause := strings.Join(setVars, ",")

			query = fmt.Sprintf(`UPDATE %s SET %s WHERE %s`, tableName, setClause, whereClause)

			if _, err := tx.NamedExec(query, data); err != nil {
				if rollbackErr := tx.Rollback(); rollbackErr != nil {
					return nil, fmt.Errorf("MultiTable UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
				}
				return nil, fmt.Errorf("MultiTable UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
			}
		} else {
			fieldList := strings.Join(fields, ",")
			bindVarList := ":" + strings.Join(fields, ",:")

			// ensure primary table's ID is included when INSERTing
			if isPrimaryTable {
				fieldList += fmt.Sprintf(",%s", idBindVar)
				bindVarList += fmt.Sprintf(",:%s", idBindVal)
			}

			query = fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s) RETURNING id", tableName, fieldList, bindVarList)

			stmt, err = tx.PrepareNamed(query)
			if err != nil {
				return nil, err
			}

			var newID int64
			if err := stmt.Get(&newID, data); err != nil {
				if rollbackErr := tx.Rollback(); rollbackErr != nil {
					return nil, fmt.Errorf("MultiTable INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
				}
				return nil, fmt.Errorf("MultiTable INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
			}

			newIDMap[tableName] = newID
		}
	}

	if err := tx.Commit(); err != nil {
		return nil, fmt.Errorf("MultiTable COMMIT error: %s", err)
	}

	return newIDMap, nil
}

func ProcessMultiTableInsertTxNoCommit(tx sqlx.Tx, data any, idBindings map[string][][]string, isPrimaryTable bool) (map[string]int64, error) {
	structTypes := reflect.TypeOf(data)
	structValues := reflect.ValueOf(data)

	var (
		tableFields     = make(map[string][]string)
		bindVarMappings = make(map[string]string)
		newIDMap        = make(map[string]int64)
	)

	for index := 0; index < structTypes.NumField(); index++ {
		tags := structTypes.Field(index).Tag

		fieldName := tags.Get("db")
		if reflect.ValueOf(fieldName).IsZero() {
			fieldName = tags.Get("json")
		}
		bindVarMappings[fieldName] = tags.Get("json")

		tblTag := tags.Get("tbl")
		valTag := tags.Get("validate")

		if valTag == "isdefault" || (valTag == "omitempty" && structValues.Field(index).IsZero()) ||
			(valTag == "omitspace" && CheckIsSpace(structTypes.Field(index), structValues.Field(index))) {
			continue
		}
		if tblTag != "" {
			tableFields[tblTag] = append(tableFields[tblTag], fieldName)
		}
	}

	for tableName, fields := range tableFields {
		var isExisting bool

		idBinding := idBindings[tableName]
		idBindVar := idBinding[0][0]
		idBindVal := idBinding[0][1]

		whereClause := generateWhereClause(idBindings[tableName])

		query := fmt.Sprintf(`SELECT COUNT(*) > 0 FROM %s WHERE %s`, tableName, whereClause)
		stmt, err := tx.PrepareNamed(query)
		if err != nil {
			return nil, err
		}
		if err := stmt.Get(&isExisting, data); err != nil {
			return nil, err
		}

		if isExisting {
			var setVars []string
			for _, bindVar := range fields {
				bindVal := bindVarMappings[bindVar]
				setVars = append(setVars, fmt.Sprintf("%s=:%s", bindVar, bindVal))
			}
			setClause := strings.Join(setVars, ",")

			query = fmt.Sprintf(`UPDATE %s SET %s WHERE %s`, tableName, setClause, whereClause)

			if _, err := tx.NamedExec(query, data); err != nil {
				if rollbackErr := tx.Rollback(); rollbackErr != nil {
					return nil, fmt.Errorf("MultiTable UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
				}
				return nil, fmt.Errorf("MultiTable UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
			}
		} else {
			fieldList := strings.Join(fields, ",")
			bindVarList := ":" + strings.Join(fields, ",:")

			// ensure primary table's ID is included when INSERTing
			if isPrimaryTable {
				if !strings.Contains(fieldList, idBindVar) {
					fieldList += fmt.Sprintf(",%s", idBindVar)
					bindVarList += fmt.Sprintf(",:%s", idBindVal)
				}
			}

			query = fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s) RETURNING id", tableName, fieldList, bindVarList)

			stmt, err = tx.PrepareNamed(query)
			if err != nil {
				return nil, err
			}

			var newID int64
			if err := stmt.Get(&newID, data); err != nil {
				if rollbackErr := tx.Rollback(); rollbackErr != nil {
					return nil, fmt.Errorf("MultiTable INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
				}
				return nil, fmt.Errorf("MultiTable INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
			}

			newIDMap[tableName] = newID
		}
	}

	return newIDMap, nil
}

func CheckIsSpace(field reflect.StructField, value reflect.Value) bool {
	switch field.Type {
	case reflect.TypeOf(domain.NullString{}):
		return value.FieldByName("String").String() == ""
	case reflect.TypeOf(domain.NullStringArr{}):
		return value.FieldByName("Arr").Len() == 0
	default:
		return false
	}
}

func ProcessMultiTableUpdate(tx sqlx.Tx, data any, idBindings map[string][][]string, fields []string, isPrimaryTable bool) (map[string]int64, error) {
	structTypes := reflect.TypeOf(data)
	structValues := reflect.ValueOf(data)

	var (
		tableFields     = make(map[string][]string)
		bindVarMappings = make(map[string]string)
		newIDMap        = make(map[string]int64)
	)

	for index := 0; index < structTypes.NumField(); index++ {
		tags := structTypes.Field(index).Tag

		fieldName := tags.Get("db")
		if reflect.ValueOf(fieldName).IsZero() {
			fieldName = tags.Get("json")
		}

		if slices.Contains(fields, fieldName) {
			bindVarMappings[fieldName] = tags.Get("json")

			tblTag := tags.Get("tbl")
			valTag := tags.Get("validate")

			if valTag == "isdefault" || (valTag == "omitempty" && structValues.Field(index).IsZero()) {
				continue
			}
			if tblTag != "" {
				tableFields[tblTag] = append(tableFields[tblTag], fieldName)
			}
		}
	}

	for tableName, fields := range tableFields {
		var isExisting bool

		idBinding := idBindings[tableName]
		idBindVar := idBinding[0][0]
		idBindVal := idBinding[0][1]

		whereClause := generateWhereClause(idBindings[tableName])

		query := fmt.Sprintf(`SELECT COUNT(*) > 0 FROM %s WHERE %s`, tableName, whereClause)
		stmt, err := tx.PrepareNamed(query)
		if err != nil {
			return nil, err
		}
		if err := stmt.Get(&isExisting, data); err != nil {
			return nil, err
		}

		if isExisting {
			var setVars []string
			for _, bindVar := range fields {
				bindVal := bindVarMappings[bindVar]
				setVars = append(setVars, fmt.Sprintf("%s=:%s", bindVar, bindVal))
			}
			setClause := strings.Join(setVars, ",")

			query = fmt.Sprintf(`UPDATE %s SET %s WHERE %s`, tableName, setClause, whereClause)

			if _, err := tx.NamedExec(query, data); err != nil {
				if rollbackErr := tx.Rollback(); rollbackErr != nil {
					return nil, fmt.Errorf("MultiTable UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
				}
				return nil, fmt.Errorf("MultiTable UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
			}
		} else {
			fieldList := strings.Join(fields, ",")
			bindVarList := ":" + strings.Join(fields, ",:")

			// ensure primary table's ID is included when INSERTing
			if isPrimaryTable {
				fieldList += fmt.Sprintf(",%s", idBindVar)
				bindVarList += fmt.Sprintf(",:%s", idBindVal)
			}

			query = fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s) RETURNING id", tableName, fieldList, bindVarList)

			stmt, err = tx.PrepareNamed(query)
			if err != nil {
				return nil, err
			}

			var newID int64
			if err := stmt.Get(&newID, data); err != nil {
				if rollbackErr := tx.Rollback(); rollbackErr != nil {
					return nil, fmt.Errorf("MultiTable INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
				}
				return nil, fmt.Errorf("MultiTable INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
			}

			newIDMap[tableName] = newID
		}
	}

	if err := tx.Commit(); err != nil {
		return nil, fmt.Errorf("MultiTable COMMIT error: %s", err)
	}

	return newIDMap, nil
}

// Initialize PgSqlClient to be used by main executable
// Will also be reused in "main_test" files to set up infrastructure for tests
// Read database connection configurations from env vars
// Test connection with a ping to verify
// Return PgSqlClient upon successful connection
// Exit if unable to read configs or db connection fails
func InitializePGSqlClient(isTest bool) domain.DBAccessor {
	// slog verbosity
	logFlag := os.Getenv("LOG_FLAG")
	logMode := logger.HIGH

	if logFlag != "" {
		if logFlag == "HIGH" {
			logMode = logger.HIGH
		}
		if logFlag == "LOW" {
			logMode = logger.LOW
		}
	}

	slogInitErr := logger.Init(logMode)

	if slogInitErr != nil {
		log.Fatalf("Error iniitalizing slog loggers\nERROR:%s", slogInitErr)
	}

	user := os.Getenv("POSTGRES_ADD_USER")
	pswd := os.Getenv("POSTGRES_ADD_PASSWORD")

	dsn := env.GenDSN(isTest, user, pswd)

	pgClient, err := pgclient.NewPgDBClient(dsn, user)

	if err != nil {
		logger.DBLogger.Error("Error on psqlClient.InitializePGSqlClient()", slog.Group(
			"params",
			"dsn", dsn,
			"user", user,
			"isTests", isTest,
		), "error", err.Error(), "service", "psqlClient", "function", "InitializePGSqlClient")
		log.Fatal("InitializePGSqlClient - Failed to connect to database with err:", err)
	}

	log.Println(dsn)
	pingErr := pgClient.Ping()
	if pingErr != nil {
		logger.DBLogger.Error("Error on pgClient.Ping()", slog.Group(
			"params",
			"dsn", dsn,
			"user", user,
			"isTests", isTest,
		), "error", pingErr.Error(), "service", "psqlClient", "function", "InitializePGSqlClient")
		log.Fatal("InitializePGSqlClient - Failed to ping database with err:", pingErr)
	}

	log.Println("InitializePGSqlClient - Connected!")

	return pgClient
}
