package api

import (
	"fmt"
	"net/http"
	"strings"
	"sync"

	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const RedcapRecordsRoute = "/redcap_records"

type RedcapRecordsHandler struct {
	redcapRecordsClient domain.RedcapRecordsAccessor
	validate            *validator.Validate
}

// Constructs RedcapRecordsHandler, passing in client for db interaction.
func NewRedcapRecordsHandler(redcapRecordsClient domain.RedcapRecordsAccessor, v *validator.Validate) *RedcapRecordsHandler {
	return &RedcapRecordsHandler{
		redcapRecordsClient: redcapRecordsClient,
		validate:            v,
	}
}

var mu sync.Mutex

// Handle HTTP GET request for Redcap records.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
func (handler *RedcapRecordsHandler) GetAllRedcapRecords(w http.ResponseWriter, r *http.Request) {
	mu.Lock()
	defer mu.Unlock()

	var redcapRecords []domain.RedcapRecordsFromDb
	var err error

	if !r.URL.Query().Has("queryBy") {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("missing required query param: ?queryBy={get | ingest}")))
		return
	}

	queryBy := r.URL.Query().Get("queryBy")

	switch queryBy {
	case "get":
		redcapRecords, err = handler.redcapRecordsClient.GetDBRecords()
	case "ingest":
		redcapRecords, err = handler.redcapRecordsClient.IngestRecords()
	default:
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid query param value (queryBy). Expected: get | ingest, Got: %s", queryBy)))
		return
	}

	if err != nil {
		if strings.Contains(err.Error(), "403") {
			render.Render(w, r, ErrForbiddenError(fmt.Errorf("forbidden access to Redcap: possibly due to invalid API tokens")))
		} else {
			render.Render(w, r, ErrServerError(err))
		}
		return
	}

	render.Render(w, r, domain.GetRedcapRecordsRenderer(redcapRecords))
}
