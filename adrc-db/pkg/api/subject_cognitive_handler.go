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

const SubjectCognitiveRoute = "/subject_cognitive"
const subjectCognitiveIdUrlParam = "id"
const SubjectCognitivePatchIdUrlParam = "id"

type SubjectCognitiveHandler struct {
	SubjectCognitiveClient domain.SubjectCognitiveAccessor
	validate               *validator.Validate
}

// Constructs SubjectCognitiveHandler, passing in client for db interaction.
func NewSubjectCognitiveHandler(SubjectCognitiveClient domain.SubjectCognitiveAccessor, v *validator.Validate) *SubjectCognitiveHandler {
	return &SubjectCognitiveHandler{
		SubjectCognitiveClient: SubjectCognitiveClient,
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

	// Note: Will changed this from Read Range to Read All since we're not using pagination yet
	subjectCognitives, err := s.SubjectCognitiveClient.ReadAll()
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	if len(subjectCognitives) != 0 {
		lastEvalKey = subjectCognitives[len(subjectCognitives)-1].ID
	}
	render.Render(w, r, domain.GetSubjectCognitiveRangeRenderer(subjectCognitives, int64(len(subjectCognitives)), lastEvalKey))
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

	subjectCognitive, err := s.SubjectCognitiveClient.ReadByID(int64(subjectCogID))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSubjectCognitiveRenderer([]domain.SubjectCognitive{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectCognitiveRenderer(subjectCognitive))
}

// Handle HTTP PATCH request for inserting a single subjectCognitive into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if subjectCognitive was successfully updated.
func (handler *SubjectCognitiveHandler) PatchSubjectCognitive(w http.ResponseWriter, r *http.Request) {
	var subjectCognitive domain.SubjectCognitive

	idParam := chi.URLParam(r, SubjectCognitivePatchIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", SubjectCognitivePatchIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.SubjectCognitive](handler.validate, r, &subjectCognitive)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resSubjectCognitive, err := handler.SubjectCognitiveClient.Update(id, subjectCognitive, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchSubjectCognitiveRenderer(resSubjectCognitive))
}

// Handle HTTP POST request for inserting a single subjectCognitive into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if subjectCognitive was successfully created.
func (handler *SubjectCognitiveHandler) PostSubjectCognitive(w http.ResponseWriter, r *http.Request) {
	var subjectCognitive domain.SubjectCognitive

	if errRender := ParsePayloadPOST[domain.SubjectCognitive](handler.validate, r, &subjectCognitive); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := handler.SubjectCognitiveClient.Create(subjectCognitive)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostSubjectCognitiveRenderer(id))
}
