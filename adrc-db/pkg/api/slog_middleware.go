package api

import (
	"log/slog"

	"net/http"
)

// TODO: check for naming convention, should this package be a part of api?
func slogMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Pre-Request Logic:
		// Determine what kind request
		// If API endpoint: log AD name

		slog.Info("request started")

		next.ServeHTTP(w, r)

		// If request finish
		slog.Info("request completed")
	})
}
