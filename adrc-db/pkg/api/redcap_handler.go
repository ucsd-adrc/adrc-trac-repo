package api

import (
	"net/http"

	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/script"
)

const RedcapRecordsRoute = "/redcap_records"

type RedcapRecordsHandler struct {
	validate *validator.Validate
}

// Constructs RedcapRecordsHandler, passing in client for db interaction.
func NewRedcapRecordsHandler(v *validator.Validate) *RedcapRecordsHandler {
	return &RedcapRecordsHandler{
		validate: v,
	}
}

// Handle HTTP GET request for Redcap records.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
func (handler *RedcapRecordsHandler) GetRecords(w http.ResponseWriter, r *http.Request) {
	body, err := script.RedcapGetRecords()
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	w.Header().Set("Content-Type", "application/json")
	render.Data(w, r, body)
}
