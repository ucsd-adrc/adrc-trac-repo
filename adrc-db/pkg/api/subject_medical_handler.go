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
const SubjectMedicalPatchIdUrlParam = "id"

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

// Handle HTTP PATCH request for inserting a single subjectmedical into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if subjectmedical was successfully updated.
func (handler *SubjectMedicalHandler) PatchSubjectMedical(w http.ResponseWriter, r *http.Request) {
	var subjectmedical domain.SubjectMedical

	idParam := chi.URLParam(r, SubjectMedicalPatchIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", SubjectMedicalPatchIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.SubjectMedical](handler.validate, r, &subjectmedical)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resSubjectmedical, err := handler.subjectmedicalClient.Update(id, subjectmedical, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchSubjectMedicalRenderer(resSubjectmedical))
}

// Handle HTTP POST request for inserting a single subjectmedical into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if subjectmedical was successfully created.
func (handler *SubjectMedicalHandler) PostSubjectMedical(w http.ResponseWriter, r *http.Request) {
	var subjectmedical domain.SubjectMedical

	if errRender := ParsePayloadPOST[domain.SubjectMedical](handler.validate, r, &subjectmedical); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := handler.subjectmedicalClient.Create(subjectmedical)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostSubjectMedicalRenderer(id))
}
