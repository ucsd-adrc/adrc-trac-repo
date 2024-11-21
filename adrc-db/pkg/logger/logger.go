package logger

import (
	"fmt"
	"io"
	"log"
	"log/slog"
	"os"
	"time"

	"net/http"

	"github.com/go-chi/httplog/v2"
)

// In each endpoint, Log AD name at start of request
// If request returns error, Log AD name, endpoint name, parameters if any, Go err (if any)
// Log when request is finished
// var APILogger *slog.Logger
var apiLogger *httplog.Logger

var apiHandler func(next http.Handler) http.Handler

// In each service (ClientRegistry, SubjectClient, ProtocolClient)
// Log start of function
// Log any time there is a query error
// Format: service name, function name, err (if any)
// Log end of function
var DBLogger *slog.Logger

// Reference: https://gitlab.com/sdsc-rds/client-repos/neurores/NeuroResServer/-/blob/33-logging-robust-logs/pkg/logger/logger.go?ref_type=heads
func Init(mode int) error {
	currentDate := time.Now().Format("2006-01-02")

	log.Printf("Log mode is %d", mode)

	opts := &slog.HandlerOptions{
		// AddSource causes handler to compute source code position of the log statement and add SrouceKey attrib to output
		AddSource: true,
		// Possible extension, omit file/line number depending on severity of logging (have to categorize severity)
	}

	// Create files for Logs
	apiLogFilePath := fmt.Sprintf("./slogs/api_logs/%s.log", currentDate)
	dbLogFilePath := fmt.Sprintf("./slogs/db_logs/%s.log", currentDate)

	// O_CREATE = If file doesn't exist, userID set to effective ID of process, groupID to group ID of dir, File permission set to mode (ie. 0660)
	// O_RDWR = Open for both reading and writing
	// O_APPEND = Position the file offset at the eof before each write operation
	apiFile, apiFileErr := os.OpenFile(apiLogFilePath, os.O_RDWR|os.O_CREATE|os.O_APPEND, 0660)
	dbFile, dbFileErr := os.OpenFile(dbLogFilePath, os.O_RDWR|os.O_CREATE|os.O_APPEND, 0660)

	if apiFileErr != nil {
		log.Fatalf("Cannot read/open api log file \nERROR: %s", apiFileErr)
	}

	if dbFileErr != nil {
		log.Fatalf("Cannot read/open database log file \nERROR: %s", dbFileErr)
	}

	apiMultiWriter := io.MultiWriter(os.Stdout, apiFile)
	dbMultiWriter := io.MultiWriter(os.Stdout, dbFile)

	// apiLogHandler := slog.NewJSONHandler(apiMultiWriter, opts)
	dbLogHandler := slog.NewJSONHandler(dbMultiWriter, opts)

	// APILogger = slog.New(apiLogHandler)
	apiLogger = httplog.NewLogger("ADRC-API-LOG", httplog.Options{
		// mininum level of severity app should log
		LogLevel: slog.LevelInfo,
		JSON:     true,
		Concise:  false,
		// logs all request headers, hides sensitive headers (auth, cookie, set-cookie)
		RequestHeaders: true,
		// routes temporarily excluded from logger for QuietDownPeriod after 1st time
		// TODO: Ask if want to enable
		QuietDownRoutes: []string{},
		QuietDownPeriod: 10 * time.Second,

		// TODO: Ask if have particular time format preferred, default = time.RFC3339Nano
		// TimeFieldFormat:,

		Writer: apiMultiWriter,
	})

	apiHandler = httplog.RequestLogger(apiLogger)

	DBLogger = slog.New(dbLogHandler)

	return nil
}

// TODO: check for naming convention, should this package be a part of api?
func HttpLoggerMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Pre-Request Logic:
		// adName := ""
		// // Log AD name? (active directory??) not yet

		next.ServeHTTP(w, r)

		// APILogger.Info("Done")
	})
}
