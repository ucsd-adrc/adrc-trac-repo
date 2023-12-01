package db_test

import (
	"fmt"
	"os"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

type TestManager struct {
	dbClient domain.DBAccessor
}

var testMgr TestManager

func Setup() {
	testMgr.dbClient = db.InitializePGSqlClient(true)
}

func TearDown() {
	testMgr.dbClient.Close()
}

func TestMain(m *testing.M) {
	Setup()
	exit := m.Run()
	TearDown()
	os.Exit(exit)
}

func min[T int64 | uint | int](a, b T) T {
	if a < b {
		return a
	}
	return b
}

func getNextID(dest interface{}, tableName string) error {
	query := `
		SELECT last_value + increment_by
		FROM pg_sequences
		WHERE sequencename = $1 AND schemaname = 'test';
	`
	sequenceName := fmt.Sprintf(`%s_id_seq`, tableName)
	return testMgr.dbClient.DB().Get(dest, query, sequenceName)
}
