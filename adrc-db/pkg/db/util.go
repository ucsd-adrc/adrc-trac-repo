// Hosts utility functions.
package db

import (
	"fmt"
	"log"
	"os"
	"reflect"
	"strconv"
	"strings"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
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
		fields = append(fields, dbTag)
		bindVars = append(bindVars, ":"+dbTag)
	}

	fieldList := strings.Join(fields, ",")
	bindVarList := strings.Join(bindVars, ",")
	return fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s)", tableName, fieldList, bindVarList)
}

// Return an UPDATE query into tableName using passed in bindVars
// useful for NamedQueries
func CreateUpdateQuery(tableName string, data any, bindVars []string) string {
	var setVars []string

	for _, bindVar := range bindVars {
		setVars = append(setVars, fmt.Sprintf("%s=:%s", bindVar, bindVar))
	}

	setList := strings.Join(setVars, ",")
	return fmt.Sprintf("UPDATE %s SET %s WHERE ID=:id", tableName, setList)
}

// Initialize PgSqlClient to be used by main executable
// Will also be reused in "main_test" files to set up infrastructure for tests
// Read database connection configurations from env vars
// Test connection with a ping to verify
// Return PgSqlClient upon successful connection
// Exit if unable to read configs or db connection fails
func InitializePGSqlClient(isTest bool) domain.DBAccessor {
	port, err := strconv.Atoi(os.Getenv("POSTGRES_PORT"))
	if err != nil {
		log.Fatal("Invalid port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("POSTGRES_HOST"), port)

	db := os.Getenv("POSTGRES_DB")
	schema := os.Getenv("POSTGRES_SCHEMA")
	if isTest {
		schema = os.Getenv("POSTGRES_TEST_SCHEMA")
        addr = fmt.Sprintf("%s:%d", os.Getenv("POSTGRES_TEST_HOST"), port)
	}

	dsn := fmt.Sprintf("postgres://%s:%s@%s/%s?search_path=%s",
		os.Getenv("POSTGRES_ADD_USER"), os.Getenv("POSTGRES_ADD_PASSWORD"), addr, db, schema)
	pgClient, err := pgclient.NewPgDBClient(dsn)

	if err != nil {
		fmt.Printf("err: %s", err)
		log.Fatal("Failed to connect to database")
	}

	pingErr := pgClient.Ping()
	if pingErr != nil {
		log.Fatal(pingErr)
	}

	log.Println("Connected!")

	return pgClient
}
