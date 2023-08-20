package api

import (
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"net/http"
	"strconv"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/render"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const SubjectRoute = "/subject"
const idUrlParam = "id"
const failGetByID = "failed to get subject by ID"

type SubjectHandler struct {
	subjectClient domain.SubjectAccessor
}

// Constructs SubjectHandler, passing in client for db interaction.
func NewSubjectHandler(subjectClient domain.SubjectAccessor) *SubjectHandler {
	return &SubjectHandler{
		subjectClient: subjectClient,
	}
}

type subjectResponse struct {
	Subjects       []domain.Subject `json:"subjects"`
	HTTPStatusCode int              `json:"-"`
}

// Render implements chi.Render.
// Create HTTP response w/ JSON body for subjects.
func (s *subjectResponse) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, s.HTTPStatusCode)
	return nil
}

// Create Renderer to render HTTP response for list of Subjects.
func subjectResponseRenderer(subjects []domain.Subject) render.Renderer {
	return &subjectResponse{
		Subjects:       subjects,
		HTTPStatusCode: 200,
	}
}

// Handle HTTP GET request for all subjects endpoint.
// Send appropriate error response if needed.
// Rely on Renderer for JSON response.
func (s *SubjectHandler) GetSubjects(w http.ResponseWriter, r *http.Request) {
	subjects, err := s.subjectClient.GetAll()
	if err != nil {
		log.Printf("%s ERROR: %s", SubjectRoute, err)
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, subjectResponseRenderer(subjects))
}

// Handle HTTP GET request for a single subject endpoint.
// Send err response if query params are invalid.
// Send err response if internal errors arise.
// Rely on Renderer for JSON response.
func (s *SubjectHandler) GetSubject(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, idUrlParam)

	if idParam == "" {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("%s %s", MissingQueryParams, idUrlParam)))
		return
	}

	subjID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s", idUrlParam)))
		return
	}

	subject, err := s.subjectClient.GetByID(int64(subjID))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, subjectResponseRenderer([]domain.Subject{}))
			return
		}
		render.Render(w, r, ErrServerError(errors.New(failGetByID)))
		return
	}

}

// Handle HTTP POST request for inserting a single subject into database.
// Send err response if POST body has missing or invalid fields.
// Send generated ID in OK response if subject was successfully created.
func (s *SubjectHandler) PostSubject(w http.ResponseWriter, r *http.Request) {
	var subject domain.Subject
	if parseErr := json.NewDecoder(r.Body).Decode(&subject); parseErr != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("%s %s", MalformedPostPayload, parseErr.Error())))
		return
	}

	id, err := s.subjectClient.Create(subject)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

}
