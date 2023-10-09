package db_test

import (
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
	testMgr.dbClient = db.InitializeMySqlClient(true)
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
