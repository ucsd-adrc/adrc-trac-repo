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

const LongitudinalRoute = "/longitudinal"
const longitudinalIdUrlParam = "subject_id"

type LongitudinalHandler struct {
	longitudinalClient domain.LongitudinalAccessor
	validate        *validator.Validate
}

// Constructs LongitudinalHandler, passing in client for db interaction.
func NewLongitudinalHandler(longitudinalClient domain.LongitudinalAccessor, v *validator.Validate) *LongitudinalHandler {
	return &LongitudinalHandler{
		longitudinalClient: longitudinalClient,
		validate:        v,
	}
}

// Handle HTTP GET request for longitudinals by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *LongitudinalHandler) GetLongitudinals(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, longitudinalIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", longitudinalIdUrlParam, idParam)))
		return
	}

	longitudinals, err := handler.longitudinalClient.ReadBySubjectID(int64(subjId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetLongitudinalRenderer([]domain.Longitudinal{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetLongitudinalRenderer(longitudinals))
}
