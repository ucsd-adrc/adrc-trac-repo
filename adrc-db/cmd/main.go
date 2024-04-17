package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

// Initialize Client to access MySQL database
// Initialize Validator to validate using struct tags
// Initialize Router to handle requests to API endpoints
// Read http listener configurations from env vars
// Start http listener/server to handle API calls
func main() {
	pgClient := db.InitializePGSqlClient(false)
	validate := api.InitializeValidator()
	router := api.InitializeRouter(pgClient, validate)

	port, err := strconv.Atoi(os.Getenv("APP_PORT"))
	if err != nil {
		log.Fatal("main - Invalid APP port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("APP_HOST"), port)

	log.Printf("main - Starting ADRC backend API Service on http://%s\n", addr)
	log.Fatal(http.ListenAndServe(addr, router))
}
