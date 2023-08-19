package app_test

import (
	"fmt"
	"log"
	"os"
	"strconv"
	"testing"

	"github.com/go-sql-driver/mysql"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/msclient"
)

type TestManager struct {
	dbClient domain.DBAccessor
}

var testMgr TestManager

func Setup() {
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

func TearDown() {
	testMgr.dbClient.Close()
}

func TestMain(m *testing.M) {
	Setup()
	exit := m.Run()
	TearDown()
	os.Exit(exit)
}
