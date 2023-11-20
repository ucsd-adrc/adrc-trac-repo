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

const DemographicsRoute = "/demographics"
const demographicsIdUrlParam = "id"

type DemographicsHandler struct {
	demographicsClient domain.DemographicsAccessor
	validate    *validator.Validate
}

// Constructs DemographicsHandler, passing in client for db interaction.
func NewDemographicsHandler(demographicsClient domain.DemographicsAccessor, v *validator.Validate) *DemographicsHandler {
	return &DemographicsHandler{
		demographicsClient: demographicsClient,
		validate:    v,
	}
}

// Handle HTTP GET request for demographics by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *DemographicsHandler) GetDemographics(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, demographicsIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", demographicsIdUrlParam, idParam)))
		return
	}

	demographics, err := handler.demographicsClient.ReadByID(int64(subjId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetDemographicsRenderer([]domain.Demographics{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetDemographicsRenderer(demographics))
}

