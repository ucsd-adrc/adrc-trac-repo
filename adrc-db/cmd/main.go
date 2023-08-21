package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"

	"github.com/go-chi/chi/v5"
	"github.com/go-playground/validator/v10"
	"github.com/go-sql-driver/mysql"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/msclient"
)

var (
	msClient domain.DBAccessor
	validate *validator.Validate
)

func main() {
	initializeDBClient()
	initializeValidator()
	initializeRouter()
}

func initializeDBClient() {
	port, err := strconv.Atoi(os.Getenv("MYSQL_PORT"))
	if err != nil {
		log.Fatal("Invalid port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("MYSQL_HOST"), port)
	msClient, err = msclient.New(mysql.Config{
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

	pingErr := msClient.Ping()
	if pingErr != nil {
		log.Fatal(pingErr)
	}

	log.Println("Connected!")
}

func initializeValidator() {
	validate = validator.New()
}

func initializeRouter() {
	port, err := strconv.Atoi(os.Getenv("APP_PORT"))
	if err != nil {
		log.Fatal("Invalid APP port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("APP_HOST"), port)

	subjectAccessor := db.NewSubjectClient(msClient)
	subjectHandler := api.NewSubjectHandler(subjectAccessor, validate)

	r := chi.NewRouter()

	// Route for endpoint: /subject
	r.Route(api.SubjectRoute, func(r chi.Router) {
		r.Get("/", subjectHandler.GetSubjects)

		r.Get("/{id}", subjectHandler.GetSubject)

		r.Post("/", subjectHandler.PostSubject)
	})

	fmt.Printf("Starting ADRC-DB Service on http://%s\n", addr)
	log.Fatal(http.ListenAndServe(addr, r))
}
