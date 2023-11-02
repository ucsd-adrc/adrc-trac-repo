// Hosts utility functions.
package db

import (
	"fmt"
	"log"
	"os"
	"reflect"
	"strconv"
	"strings"

	"github.com/go-sql-driver/mysql"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/msclient"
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

// Initialize MySqlClient to be used by main executable
// Will also be reused in "main_test" files to set up infrastructure for tests
// Read database connection configurations from env vars
// Test connection with a ping to verify
// Return MySqlClient upon successful connection
// Exit if unable to read configs or db connection fails
func InitializeMySqlClient(isTest bool) domain.DBAccessor {
	port, err := strconv.Atoi(os.Getenv("MYSQL_PORT"))
	if err != nil {
		log.Fatal("Invalid port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("MYSQL_HOST"), port)

	db := os.Getenv("MYSQL_DATABASE")
	if isTest {
		db = os.Getenv("MYSQL_TEST_DB")
	}

	msClient, err := msclient.New(mysql.Config{
		User:      os.Getenv("MYSQL_USER"),
		Passwd:    os.Getenv("MYSQL_PASSWORD"),
		Net:       "tcp",
		Addr:      addr,
		DBName:    db,
		ParseTime: true,
	})

	if err != nil {
		log.Fatal("Failed to connect to database")
	}

	pingErr := msClient.Ping()
	if pingErr != nil {
		log.Fatal(pingErr)
	}

	log.Println("Connected!")

	return msClient
}

func InitializePGSqlClient(isTest bool) domain.DBAccessor {
	port, err := strconv.Atoi(os.Getenv("POSTGRES_PORT"))
	if err != nil {
		log.Fatal("Invalid port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("POSTGRES_HOST"), port)

	db := os.Getenv("POSTGRES_DB")
	schema := os.Getenv("POSTGRES_SCHEMA")
	if isTest {
		db = os.Getenv("POSTGRES_TEST_SCHEMA")
	}

	dsn := fmt.Sprintf("postgres://%s:%s@%s/%s?search_path=%s",
		os.Getenv("POSTGRES_USER"), os.Getenv("POSTGRES_PASSWORD"), addr, db, schema)
	pgClient, err := msclient.NewPgDBClient(dsn)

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
