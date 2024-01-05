package api

import (
	"database/sql"
	"fmt"
	"net/http"
	"strconv"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const VisitsRoute = "/visits"
const visitsIdUrlParam = "subject_id"

type VisitsHandler struct {
	visitsClient domain.VisitsAccessor
	validate        *validator.Validate
}

// Constructs VisitsHandler, passing in client for db interaction.
func NewVisitsHandler(visitsClient domain.VisitsAccessor, v *validator.Validate) *VisitsHandler {
	return &VisitsHandler{
		visitsClient: visitsClient,
		validate:        v,
	}
}

// Handle HTTP GET request for records by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *VisitsHandler) GetRecords(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, visitsIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", visitsIdUrlParam, idParam)))
		return
	}

	records, err := handler.visitsClient.ReadBySubjectID(int64(subjId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetVisitsRenderer([]domain.Visits{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetVisitsRenderer(records))
}
