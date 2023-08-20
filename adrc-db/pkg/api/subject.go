package api

import (
	"database/sql"
	"errors"
	"fmt"
	"log"
	"net/http"
	"strconv"

	"github.com/go-chi/render"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const SubjectRoute = "/subject"
const subjectQueryParam = "id"
const failGetByID = "failed to get subject by ID"

type SubjectHandler struct {
	subjectClient domain.SubjectAccessor
}

// Constructs SubjectHandler, passing in client for db interaction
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
// Create HTTP response w/ JSON body for subjects
func (s *subjectResponse) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, s.HTTPStatusCode)
	return nil
}

// Create Renderer to render HTTP response for list of Subjects
func subjectResponseRenderer(subjects []domain.Subject) render.Renderer {
	return &subjectResponse{
		Subjects:       subjects,
		HTTPStatusCode: 200,
	}
}

// Handle HTTP GET request for all subjects endpoint
// Send appropriate error response if needed
// Rely on Renderer for JSON response
func (s *SubjectHandler) GetSubjects(w http.ResponseWriter, r *http.Request) {
	subjects, err := s.subjectClient.GetAll()
	if err != nil {
		log.Printf("%s ERROR: %s", SubjectRoute, err)
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, subjectResponseRenderer(subjects))
}

// Handle HTTP GET request for a single subject endpoint
// Send err response if query params are invalid
// Send err response if internal errors arise
// Rely on Renderer for JSON response
func (s *SubjectHandler) GetSubject(w http.ResponseWriter, r *http.Request) {
	params := r.URL.Query()

	if !params.Has(subjectQueryParam) {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("%s %s", MissingQueryParams, subjectQueryParam)))
		return
	}

	subjParam := params.Get(subjectQueryParam)
	subjID, err := strconv.Atoi(subjParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s", subjectQueryParam)))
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

	render.Render(w, r, subjectResponseRenderer([]domain.Subject{subject}))
}
