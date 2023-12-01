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

const SubjectCognitiveRoute = "/subject/cognitive"
const subjectCognitiveIdUrlParam = "id"

type SubjectCognitiveHandler struct {
	subjectCognitiveClient domain.SubjectCognitiveAccessor
	validate               *validator.Validate
}

// Constructs SubjectCognitiveHandler, passing in client for db interaction.
func NewSubjectCognitiveHandler(subjectCognitiveClient domain.SubjectCognitiveAccessor, v *validator.Validate) *SubjectCognitiveHandler {
	return &SubjectCognitiveHandler{
		subjectCognitiveClient: subjectCognitiveClient,
		validate:               v,
	}
}

// Handle HTTP GET request for range/all subjectCognitives endpoint.
// Send err response if query params are invalid
// Send appropriate error response if needed.
// Rely on Renderer for JSON response.
func (s *SubjectCognitiveHandler) GetSubjectCognitives(w http.ResponseWriter, r *http.Request) {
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

	subjectCognitives, total, err := s.subjectCognitiveClient.ReadRange(offset, limit)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	if len(subjectCognitives) != 0 {
		lastEvalKey = subjectCognitives[len(subjectCognitives)-1].ID
	}
	render.Render(w, r, domain.GetSubjectCognitiveRangeRenderer(subjectCognitives, total, lastEvalKey))
}

// Handle HTTP GET request for a single subject vognitive endpoint.
// Send err response if URL params are invalid.
// Send err response if internal errors arise.
// Rely on Renderer for JSON response.
func (s *SubjectCognitiveHandler) GetSubjectCognitive(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectCognitiveIdUrlParam)

	subjectCogID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectCognitiveIdUrlParam, idParam)))
		return
	}

	subjectCognitive, err := s.subjectCognitiveClient.ReadByID(int64(subjectCogID))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSubjectCognitiveRenderer([]domain.SubjectCognitive{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectCognitiveRenderer([]domain.SubjectCognitive{subjectCognitive}))
}
