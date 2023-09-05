package api

import (
	"database/sql"
	"fmt"
	"log"
	"net/http"
	"strconv"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const SubjectRoute = "/subject"
const idUrlParam = "id"

type SubjectHandler struct {
	subjectClient domain.SubjectAccessor
	validate      *validator.Validate
}

// Constructs SubjectHandler, passing in client for db interaction.
func NewSubjectHandler(subjectClient domain.SubjectAccessor, v *validator.Validate) *SubjectHandler {
	return &SubjectHandler{
		subjectClient: subjectClient,
		validate:      v,
	}
}

// Handle HTTP GET request for all subjects endpoint.
// Send appropriate error response if needed.
// Rely on Renderer for JSON response.
func (s *SubjectHandler) GetSubjects(w http.ResponseWriter, r *http.Request) {
	subjects, err := s.subjectClient.ReadAll()
	if err != nil {
		log.Printf("%s ERROR: %s", SubjectRoute, err)
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectRenderer(subjects))
}

// Handle HTTP GET request for a single subject endpoint.
// Send err response if query params are invalid.
// Send err response if internal errors arise.
// Rely on Renderer for JSON response.
func (s *SubjectHandler) GetSubject(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, idUrlParam)

	subjID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s", idUrlParam)))
		return
	}

	subject, err := s.subjectClient.ReadByID(int64(subjID))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSubjectRenderer([]domain.Subject{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectRenderer([]domain.Subject{subject}))
}

// Handle HTTP POST request for inserting a single subject into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if subject was successfully created.
func (s *SubjectHandler) PostSubject(w http.ResponseWriter, r *http.Request) {
	var subject domain.Subject

	if errRender := ParsePayloadPOST[domain.Subject](s.validate, r, &subject); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := s.subjectClient.Create(subject)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostSubjectRenderer(id))
}

// Handle HTTP DELETE request for deleting a single subject from database.
// Send err response if any internal issues arise
// Send nothing in response if subject was successfully deleted.
func (s *SubjectHandler) DeleteSubject(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, idUrlParam)

	subjID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s", idUrlParam)))
		return
	}

	err = s.subjectClient.DeleteByID(int64(subjID))
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteSubjectRenderer())
}

// Handle HTTP DELETE request for deleting all subjects from database.
// Send err response if any internal issues arise
// Send nothing in response if subject ws successfully deleted.
func (s *SubjectHandler) DeleteAllSubjects(w http.ResponseWriter, r *http.Request) {
	err := s.subjectClient.DeleteAll()
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteSubjectRenderer())
}
