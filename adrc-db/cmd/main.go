package main

import (
	"fmt"
	"log"
	"os"
	"strconv"

	"github.com/go-sql-driver/mysql"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/msclient"
)

var msClient domain.DBAccessor

func main() {
	initialize()
}

func initialize() {
	port, err := strconv.Atoi(os.Getenv("MYSQL_PORT"))
	if err != nil {
		log.Fatal("Invalid port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("MYSQL_HOST"), port)
	msClient, err = msclient.New(mysql.Config{
		User:   os.Getenv("MYSQL_USER"),
		Passwd: os.Getenv("MYSQL_PASSWORD"),
		Net:    "tcp",
		Addr:   addr,
		DBName: os.Getenv("MYSQL_DATABASE"),
	})

	if err != nil {
		log.Fatal("Failed to connect to database")
	}

	pingErr := msClient.Ping()
	if pingErr != nil {
		log.Fatal(pingErr)
	}

	log.Println("Connected!")
}
