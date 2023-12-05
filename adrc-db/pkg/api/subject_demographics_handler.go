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

const SubjectDemographicsRoute = "/subject_demographics"
const subjectDemographicsIdUrlParam = "id"

type SubjectDemographicsHandler struct {
	subjectDemographicsClient domain.SubjectDemographicsAccessor
	validate    *validator.Validate
}

// Constructs SubjectDemographicsHandler, passing in client for db interaction.
func NewSubjectDemographicsHandler(subjectDemographicsClient domain.SubjectDemographicsAccessor, v *validator.Validate) *SubjectDemographicsHandler {
	return &SubjectDemographicsHandler{
		subjectDemographicsClient: subjectDemographicsClient,
		validate:    v,
	}
}

// Handle HTTP GET request for subjectDemographics by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *SubjectDemographicsHandler) GetSubjectDemographics(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectDemographicsIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectDemographicsIdUrlParam, idParam)))
		return
	}

	demographics, err := handler.subjectDemographicsClient.ReadByID(int64(id))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSubjectDemographicsRenderer([]domain.SubjectDemographics{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectDemographicsRenderer(demographics))
}

