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

type getResponse struct {
	Subjects       []domain.Subject `json:"subjects"`
	HTTPStatusCode int              `json:"-"`
}

// Render implements chi.Render.
// Create HTTP response w/ JSON body for subjects.
func (resp *getResponse) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Create Renderer to render HTTP response for sucessful GET requests.
func getResponseRenderer(subjects []domain.Subject) render.Renderer {
	return &getResponse{
		Subjects:       subjects,
		HTTPStatusCode: 200,
	}
}

type postResponse struct {
	ID             int64 `json:"id"`
	HTTPStatusCode int   `json:"-"`
}

// Render implements chi.Render.
// Create HTTP response w/ generated ID in JSON body for successful POST.
func (resp *postResponse) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Create Renderer to render HTTP response for sucessful POST requests.
func postResponseRenderer(id int64) render.Renderer {
	return &postResponse{
		ID:             id,
		HTTPStatusCode: 200,
	}
}

type SubjectHandler struct {
	subjectClient domain.SubjectAccessor
}

// Constructs SubjectHandler, passing in client for db interaction.
func NewSubjectHandler(subjectClient domain.SubjectAccessor) *SubjectHandler {
	return &SubjectHandler{
		subjectClient: subjectClient,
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

	render.Render(w, r, getResponseRenderer(subjects))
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
			render.Render(w, r, getResponseRenderer([]domain.Subject{}))
			return
		}
		render.Render(w, r, ErrServerError(errors.New(failGetByID)))
		return
	}

	render.Render(w, r, getResponseRenderer([]domain.Subject{subject}))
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

	render.Render(w, r, postResponseRenderer(id))
}
