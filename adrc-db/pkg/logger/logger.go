package logger

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"log/slog"
	"os"
	"time"

	"net/http"

	"github.com/go-chi/chi/v5/middleware"
)

const (
	LOW = iota + 1
	HIGH
)

// In each endpoint, Log AD name at start of request
// If request returns error, Log AD name, endpoint name, parameters if any, Go err (if any)
// Log when request is finished
var APILogger *slog.Logger

var apiWriter io.Writer

// In each service (ClientRegistry, SubjectClient, ProtocolClient)
// Log start of function
// Log any time there is a query error
// Format: service name, function name, err (if any)
// Log end of function
var DBLogger *slog.Logger

// Reference: https://gitlab.com/sdsc-rds/client-repos/neurores/NeuroResServer/-/blob/33-logging-robust-logs/pkg/logger/logger.go?ref_type=heads
func Init(mode int) error {
	currentDate := time.Now().Format("2006-01-02")

	api_opts := &slog.HandlerOptions{
		AddSource: false,
	}

	db_opts := &slog.HandlerOptions{
		// AddSource causes handler to compute source code position of the log statement and add SourceKey attrib to output
		AddSource: true,
		// omit file/line number depending on verposity of logging
		ReplaceAttr: func(groups []string, a slog.Attr) slog.Attr {
			if a.Key == "file" || a.Key == "line" {
				if mode == LOW {
					return slog.Attr{}
				}
			}

			return slog.Attr{Key: a.Key, Value: a.Value}
		},
	}

	apiLogDir := "./slogs/api_logs"
	dbLogDir := "./slogs/db_logs"

	os.MkdirAll(apiLogDir, os.ModePerm)
	os.MkdirAll(dbLogDir, os.ModePerm)
	// Create files for Logs
	apiLogFilePath := fmt.Sprintf("slogs/api_logs/%s.log", currentDate)
	dbLogFilePath := fmt.Sprintf("slogs/db_logs/%s.log", currentDate)

	// O_CREATE = If file doesn't exist, userID set to effective ID of process, groupID to group ID of dir, File permission set to mode (ie. 0666)
	// O_RDWR = Open for both reading and writing
	// O_APPEND = Position the file offset at the eof before each write operation
	apiFile, apiFileErr := os.OpenFile(apiLogFilePath, os.O_RDWR|os.O_CREATE|os.O_APPEND, 0666)
	dbFile, dbFileErr := os.OpenFile(dbLogFilePath, os.O_RDWR|os.O_CREATE|os.O_APPEND, 0666)

	if apiFileErr != nil {
		log.Fatalf("Cannot read/open api log file \nERROR: %s", apiFileErr)
	}

	if dbFileErr != nil {
		log.Fatalf("Cannot read/open database log file \nERROR: %s", dbFileErr)
	}

	apiMultiWriter := io.MultiWriter(os.Stdout, apiFile)
	dbMultiWriter := io.MultiWriter(os.Stdout, dbFile)

	apiLogHandler := slog.NewJSONHandler(apiMultiWriter, api_opts)
	dbLogHandler := slog.NewJSONHandler(dbMultiWriter, db_opts)

	APILogger = slog.New(apiLogHandler)
	DBLogger = slog.New(dbLogHandler)

	return nil
}

// type LogWriter struct {
// 	rw         http.ResponseWriter
// 	err        error
// 	statusCode int
// }

// func (lw LogWriter) Header() http.Header {
// 	return lw.rw.Header()
// }

// func (lw LogWriter) Write(buf []byte) (int, error) {
// 	num, err := lw.rw.Write(buf)
// 	lw.err = err
// 	return num, err
// }

// func (lw *LogWriter) WriteHeader(statusCode int) {
// 	// If header already written to, cannot write to again.
// 	prevCode := lw.statusCode

// 	lw.rw.WriteHeader(statusCode)

// 	// If header already written to, cannot WriteHeader again.
// 	if prevCode != -1 {
// 		return
// 	}

// 	if isValidHeaderCode(statusCode) {
// 		lw.statusCode = statusCode
// 	}
// }

// func (lw LogWriter) GetCode() int {
// 	if lw.statusCode == -1 {
// 		return 200
// 	}
// 	return lw.statusCode
// }

// func isValidHeaderCode(code int) bool {
// 	if code < 100 || code > 999 {
// 		return false
// 	}

// 	return true
// }

// based on https://github.com/go-chi/httplog/blob/master/httplog.go

type HttpLoggerMiddleware struct {
	Logger *slog.Logger
}

func (l *HttpLoggerMiddleware) NewLogEntry(r *http.Request) middleware.LogEntry {
	entry := &httpLogEntry{
		Logger:  l.Logger,
		request: r,
	}

	reqURLStr := r.URL.String()

	entry.Logger.Info("Start", "request", reqURLStr)

	return entry
}

type httpLogEntry struct {
	Logger  *slog.Logger
	request *http.Request
}

func (l *httpLogEntry) Write(status, bytes int, header http.Header, elapsed time.Duration, extra interface{}) {
	request := l.request
	reqURLStr := request.URL.String()

	if isErrorCode(status) {
		// If request returns error,(TODO: Log AD name), endpoint name, parameters if any, Go err (if any)
		endpointName := request.URL.Path
		method := request.Method

		e := request.ParseForm()
		if e != nil {
			log.Printf("HttpLoggerMiddleware: ParseForm failed")
		}

		paramMap := request.Form

		paramJSON, _ := json.Marshal(paramMap)
		paramJSONString := string(paramJSON)

		l.Logger.Error("Request Returned Error", "code", status, "endpoint name", endpointName, "method", method, "parameters", paramJSONString)
	}

	l.Logger.Info("Done", "request", reqURLStr)
}

func (l *httpLogEntry) Panic(v interface{}, stack []byte) {
	stacktrace := string(stack)

	l.Logger.Error("Panic", "stacktrace", slog.StringValue(stacktrace), "panic", fmt.Sprintf("%+v", v))
}

func isErrorCode(statusCode int) bool {
	return ((statusCode < 200) || (299 < statusCode))
}

// func HttpLoggerMiddleware(next http.Handler) http.Handler {
// 	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
// 		// Pre-Request Logic:
// 		// TODO: log Active Directory name (once implemented)
// 		logW := LogWriter{w, nil, -1}

// 		reqURLStr := r.URL.String()

// 		APILogger.Info("Start", "request", reqURLStr)

// 		next.ServeHTTP(logW, r)

// 		if logW.err != nil || isErrorCode(logW.GetCode()) {
// 			// If request returns error,(TODO: Log AD name), endpoint name, parameters if any, Go err (if any)
// 			endpointName := r.URL.Path
// 			method := r.Method

// 			e := r.ParseForm()
// 			if e != nil {
// 				log.Printf("HttpLoggerMiddleware: ParseForm failed")
// 			}

// 			paramMap := r.Form

// 			paramJSON, _ := json.Marshal(paramMap)
// 			paramJSONString := string(paramJSON)

// 			if logW.err != nil {
// 				APILogger.Error("Request Returned Error", "endpoint name", endpointName, "method", method, "parameters", paramJSONString, "error", logW.err.Error())
// 			} else {
// 				APILogger.Error("Request Returned Error", "endpoint name", endpointName, "method", method, "parameters", paramJSONString)
// 			}
// 		}
// 		APILogger.Info("Done", "request", reqURLStr)
// 	})
// }
