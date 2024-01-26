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

const SubjectMedicalRoute = "/subject_medical"
const SubjectMedicalIdUrlParam = "subject_id"

type SubjectMedicalHandler struct {
	subjectmedicalClient domain.SubjectMedicalAccessor
	validate             *validator.Validate
}

// Constructs SubjectMedicalHandler, passing in client for db interaction.
func NewSubjectMedicalHandler(subjectmedicalClient domain.SubjectMedicalAccessor, v *validator.Validate) *SubjectMedicalHandler {
	return &SubjectMedicalHandler{
		subjectmedicalClient: subjectmedicalClient,
		validate:             v,
	}
}

// Handle HTTP GET request for SubjectMedical by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *SubjectMedicalHandler) GetSubjectMedical(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, SubjectMedicalIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", SubjectMedicalIdUrlParam, idParam)))
		return
	}

	subjectmedical, err := handler.subjectmedicalClient.ReadBySubjectID(int64(subjId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSubjectMedicalRenderer([]domain.SubjectMedical{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectMedicalRenderer(subjectmedical))
}
