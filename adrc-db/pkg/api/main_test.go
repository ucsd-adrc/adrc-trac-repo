package api

import (
	"fmt"
	"log"
	"os"
	"strconv"
	"testing"

	"github.com/go-chi/chi/v5"
	"github.com/go-playground/validator/v10"
	"github.com/go-sql-driver/mysql"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/msclient"
)

type TestManager struct {
	dbClient domain.DBAccessor
	r        chi.Router
	v        *validator.Validate
}

var testMgr TestManager

func initDBClient() {
	port, err := strconv.Atoi(os.Getenv("MYSQL_PORT"))

	if err != nil {
		log.Fatal("Invalid port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("MYSQL_HOST"), port)

	msClient, err := msclient.New(mysql.Config{
		User:      os.Getenv("MYSQL_USER"),
		Passwd:    os.Getenv("MYSQL_PASSWORD"),
		Net:       "tcp",
		Addr:      addr,
		DBName:    os.Getenv("MYSQL_DATABASE"),
		ParseTime: true,
	})
	if err != nil {
		log.Fatal("Failed to connect to database")
	}

	testMgr.dbClient = msClient
}

func initValidator() {
	testMgr.v = validator.New()
}

func initRouter() {
	s := db.NewSubjectClient(testMgr.dbClient)
	h := NewSubjectHandler(s, testMgr.v)

	r := chi.NewRouter()
	r.Route(SubjectRoute, func(r chi.Router) {
		r.Get("/", h.GetSubjects)
		r.Get("/{id}", h.GetSubject)
		r.Post("/", h.PostSubject)
	})

	testMgr.r = r
}

func TearDown() {
	testMgr.dbClient.Close()
}

func Setup() {
	initDBClient()

	initValidator()

	initRouter()
}

func TestMain(m *testing.M) {
	Setup()
	exit := m.Run()
	TearDown()
	os.Exit(exit)
}
