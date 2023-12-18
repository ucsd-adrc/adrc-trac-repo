9package api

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

const SubjectRoute = "/subject"
const subjectIdUrlParam = "id"
const offsetQueryParam = "offset"
const limitQueryParam = "limit"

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

// Handle HTTP GET request for range/all subjects endpoint.
// Send err response if query params are invalid
// Send appropriate error response if needed.
// Rely on Renderer for JSON response.
func (s *SubjectHandler) GetSubjects(w http.ResponseWriter, r *http.Request) {
	var offset, limit, lastEvalKey int64
	var err error

	if r.URL.Query().Has(offsetQueryParam) {
		offset, err = strconv.ParseInt(r.URL.Query().Get(offsetQueryParam), 10, 64)
		if offset < 0 {
			render.Render(w, r, ErrInvalidRequest(fmt.Errorf(InvalidOffsetParam, offset)))
			return
		}
		if err != nil {
			render.Render(w, r, ErrInvalidRequest(err))
			return
		}
	}

	if r.URL.Query().Has(limitQueryParam) {
		limit, err = strconv.ParseInt(r.URL.Query().Get(limitQueryParam), 10, 64)
		if limit < 0 {
			render.Render(w, r, ErrInvalidRequest(fmt.Errorf(InvalidLimitParam, limit)))
			return
		}
		if err != nil {
			render.Render(w, r, ErrInvalidRequest(err))
			return
		}
	}

	subjects, total, err := s.subjectClient.ReadRange(offset, limit)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	if len(subjects) != 0 {
		lastEvalKey = subjects[len(subjects)-1].ID
	}
	render.Render(w, r, domain.GetSubjectRangeRenderer(subjects, total, lastEvalKey))
}

// Handle HTTP GET request for a single subject endpoint.
// Send err response if URL params are invalid.
// Send err response if internal errors arise.
// Rely on Renderer for JSON response.
func (s *SubjectHandler) GetSubject(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectIdUrlParam)

	subjID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectIdUrlParam, idParam)))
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

// Handle HTTP PATCH request for inserting a single subject into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if subject was successfully updated.
func (s *SubjectHandler) PatchSubject(w http.ResponseWriter, r *http.Request) {
	var subject domain.Subject

	idParam := chi.URLParam(r, subjectIdUrlParam)

	subjID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.Subject](s.validate, r, &subject)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resSubject, err := s.subjectClient.Update(int64(subjID), subject, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchSubjectRenderer(resSubject))
}

// Handle HTTP DELETE request for deleting a single subject from database.
// Send err response if any internal issues arise
// Send nothing in response if subject was successfully deleted.
func (s *SubjectHandler) DeleteSubject(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectIdUrlParam)

	subjID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s", subjectIdUrlParam)))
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
