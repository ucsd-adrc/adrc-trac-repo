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

const SubjectReferredRoute = "/subject_referred"
const SubjectReferredIdUrlParam = "id"

type SubjectReferredHandler struct {
	SubjectReferredClient domain.SubjectReferredAccessor
	validate              *validator.Validate
}

// Constructs SubjectReferredHandler, passing in client for db interaction.
func NewSubjectReferredHandler(SubjectReferredClient domain.SubjectReferredAccessor, v *validator.Validate) *SubjectReferredHandler {
	return &SubjectReferredHandler{
		SubjectReferredClient: SubjectReferredClient,
		validate:              v,
	}
}

// Handle HTTP GET request for SubjectReferred entries by ID.
// ?queryBy={protocol | subject}: mandatory, selects which id to query by
// Send err response if URL params are invalid.
// Send err response if internal errors arise.
// Rely on Renderer for JSON response.
func (s *SubjectReferredHandler) GetSubjectReferred(w http.ResponseWriter, r *http.Request) {
	// Parse ?queryBy={protocol | subject}
	if !r.URL.Query().Has("queryBy") {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("missing required query param: ?queryBy={protocol | subject}")))
		return
	}

	var readByFunc func(int) ([]domain.SubjectReferred, error)
	queryBy := r.URL.Query().Get("queryBy")

	switch queryBy {
	case "protocol":
		readByFunc = s.SubjectReferredClient.ReadByProtocolID
	case "subject":
		readByFunc = s.SubjectReferredClient.ReadBySubjectID
	default:
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid query param value (queryBy). Expected: protocol | subject, Got: %s", queryBy)))
		return
	}

	// Parse /{id}
	idParam := chi.URLParam(r, SubjectReferredIdUrlParam)
	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", SubjectReferredIdUrlParam, idParam)))
		return
	}

	// call selected client query function
	SubjectReferred, err := readByFunc(id)
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSubjectReferredRenderer([]domain.SubjectReferred{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectReferredRenderer(SubjectReferred))
}

// Handle HTTP PATCH request for inserting a single subjectReferred into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if subjectReferred was successfully updated.
func (handler *SubjectReferredHandler) PatchSubjectReferred(w http.ResponseWriter, r *http.Request) {
	var subjectReferred domain.SubjectReferred

	idParam := chi.URLParam(r, SubjectReferredIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", SubjectReferredIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.SubjectReferred](handler.validate, r, &subjectReferred)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resSubjectReferred, err := handler.SubjectReferredClient.Update(id, subjectReferred, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchSubjectReferredRenderer(resSubjectReferred))
}

// Handle HTTP POST request for inserting a single subjectReferred into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if subjectReferred was successfully created.
func (handler *SubjectReferredHandler) PostSubjectReferred(w http.ResponseWriter, r *http.Request) {
	var subjectReferred domain.SubjectReferred

	if errRender := ParsePayloadPOST[domain.SubjectReferred](handler.validate, r, &subjectReferred); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resSubjectReferred, err := handler.SubjectReferredClient.Create(subjectReferred)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostSubjectReferredRenderer(resSubjectReferred))
}

func (handler *SubjectReferredHandler) DeleteSubjectReferred(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, SubjectReferredIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", SubjectReferredIdUrlParam, idParam)))
		return
	}

	if err := handler.SubjectReferredClient.DeleteByID(id); err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteSubjectReferredRenderer())
}
