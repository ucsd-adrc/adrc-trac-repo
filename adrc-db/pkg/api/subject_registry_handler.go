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

const SubjectRegistryRoute = "/subject_registry"
const subjectRegistryIdUrlParam = "id"

type SubjectRegistryHandler struct {
	subjectRegistryClient domain.SubjectRegistryAccessor
	validate              *validator.Validate
}

// Constructs SubjectRegsitryHandler, passing in client for db interaction.
func NewSubjectRegistryHandler(subjectRegistryClient domain.SubjectRegistryAccessor, v *validator.Validate) *SubjectRegistryHandler {
	return &SubjectRegistryHandler{
		subjectRegistryClient: subjectRegistryClient,
		validate:              v,
	}
}

// Handle HTTP GET request for subjectRegistry by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *SubjectRegistryHandler) GetSubjectRegistry(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectRegistryIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectRegistryIdUrlParam, idParam)))
		return
	}

	registry, err := handler.subjectRegistryClient.ReadBySubjectID(int64(id))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSubjectRegistryRenderer([]domain.SubjectRegistry{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectRegistryRenderer(registry))
}
