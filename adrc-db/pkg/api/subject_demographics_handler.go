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
	validate                  *validator.Validate
}

// Constructs SubjectDemographicsHandler, passing in client for db interaction.
func NewSubjectDemographicsHandler(subjectDemographicsClient domain.SubjectDemographicsAccessor, v *validator.Validate) *SubjectDemographicsHandler {
	return &SubjectDemographicsHandler{
		subjectDemographicsClient: subjectDemographicsClient,
		validate:                  v,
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

// Handle HTTP PATCH request for inserting a single subjectDemographics into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if subjectmedical was successfully updated.
func (handler *SubjectDemographicsHandler) PatchSubjectDemographics(w http.ResponseWriter, r *http.Request) {
	var subjectdemographics domain.SubjectDemographics

	idParam := chi.URLParam(r, subjectDemographicsIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectDemographicsIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.SubjectDemographics](handler.validate, r, &subjectdemographics)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resSubjectDemographics, err := handler.subjectDemographicsClient.Update(id, subjectdemographics, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchSubjectDemographicsRenderer(resSubjectDemographics))
}

// Handle HTTP POST request for inserting a single subjectmedical into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if subjectmedical was successfully created.
func (handler *SubjectDemographicsHandler) PostSubjectDemographics(w http.ResponseWriter, r *http.Request) {
	var subjectdemographics domain.SubjectDemographics

	if errRender := ParsePayloadPOST[domain.SubjectDemographics](handler.validate, r, &subjectdemographics); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := handler.subjectDemographicsClient.Create(subjectdemographics)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostSubjectDemographicsRenderer(id))
}
