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

// Handle HTTP GET request for range/all SubjectReferreds endpoint.
// Send err response if query params are invalid
// Send appropriate error response if needed.
// Rely on Renderer for JSON response.
func (s *SubjectReferredHandler) GetSubjectReferredRange(w http.ResponseWriter, r *http.Request) {
	var offset, limit, lastEvalKey int
	var err error

	if r.URL.Query().Has(offsetQueryParam) {
		offset, err = strconv.Atoi(r.URL.Query().Get(offsetQueryParam))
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
		limit, err = strconv.Atoi(r.URL.Query().Get(limitQueryParam))
		if limit < 0 {
			render.Render(w, r, ErrInvalidRequest(fmt.Errorf(InvalidLimitParam, limit)))
			return
		}
		if err != nil {
			render.Render(w, r, ErrInvalidRequest(err))
			return
		}
	}

	SubjectReferreds, total, err := s.SubjectReferredClient.ReadRange(offset, limit)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	if len(SubjectReferreds) != 0 {
		lastEvalKey = SubjectReferreds[len(SubjectReferreds)-1].ID
	}
	render.Render(w, r, domain.GetSubjectReferredRangeRenderer(SubjectReferreds, total, lastEvalKey))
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
