package api

import (
	"os"
	"testing"

	"github.com/go-chi/chi/v5"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

type TestManager struct {
	dbClient domain.DBAccessor
	r        *chi.Mux
	v        *validator.Validate
}

var testMgr TestManager

func TearDown() {
	testMgr.dbClient.Close()
}

func Setup() {
	testMgr.dbClient = db.InitializeMySqlClient(true)
	testMgr.v = InitializeValidator()
	testMgr.r = InitializeRouter(testMgr.dbClient, testMgr.v)
}

func TestMain(m *testing.M) {
	Setup()
	exit := m.Run()
	TearDown()
	os.Exit(exit)
}
