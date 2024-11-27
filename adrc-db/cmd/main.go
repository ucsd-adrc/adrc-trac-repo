package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

// Initialize Client to access MySQL database
// Initialize Validator to validate using struct tags
// Initialize Router to handle requests to API endpoints
// Read http listener configurations from env vars
// Start http listener/server to handle API calls
func main() {
	// slog verbosity
	// TODO: Ask Steven if want to have log verbosity set
	// a) in code
	// b) as environemntal variable
	logFlag := os.Getenv("LOG_FLAG")
	logMode := logger.HIGH

	if logFlag != "" {
		if logFlag == "HIGH" {
			logMode = logger.HIGH
		}
		if logFlag == "LOW" {
			logMode = logger.LOW
		}
	}

	slogInitErr := logger.Init(logMode)

	if slogInitErr != nil {
		log.Fatalf("Error iniitalizing slog loggers\nERROR:%s", slogInitErr)
	}

	pgClient := db.InitializePGSqlClient(false)
	validate := api.InitializeValidator()
	router := api.InitializeRouter(pgClient, validate)

	env_port := os.Getenv("APP_PORT")
	port, err := strconv.Atoi(env_port)
	if err != nil {
		log.Fatal("main - Invalid APP_PORT read from ENV, expected a number value but received:", env_port)
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("APP_HOST"), port)

	log.Printf("main - Starting ADRC backend API Service on http://%s\n", addr)
	log.Fatal(http.ListenAndServe(addr, router))
}
