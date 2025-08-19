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

const SubjectLabMriRoute = "/subject_lab_mri"
const SubjectLabLpRoute = "/subject_lab_lp"
const SubjectLabPetRoute = "/subject_lab_pet"
const SubjectLabPwvRoute = "/subject_lab_pwv"
const SubjectLabSkinRoute = "/subject_lab_skin"
const subjectLabIdUrlParam = "id"

type SubjectLabHandler[T domain.SubjectLabMri | domain.SubjectLabLp | domain.SubjectLabPet | domain.SubjectLabPwv | domain.SubjectLabSkin] struct {
	SubjectLabClient domain.SubjectLabAccessor[T]
	validate         *validator.Validate
}

// Constructs SubjectCognitiveHandler, passing in client for db interaction.
func NewSubjectLabHandler[T domain.SubjectLabMri | domain.SubjectLabLp | domain.SubjectLabPet | domain.SubjectLabPwv | domain.SubjectLabSkin](SubjectLabClient domain.SubjectLabAccessor[T], v *validator.Validate) *SubjectLabHandler[T] {
	return &SubjectLabHandler[T]{
		SubjectLabClient: SubjectLabClient,
		validate:         v,
	}
}

// Handle HTTP GET request for range/all subjectLabs endpoint.
// Send err response if query params are invalid
// Send appropriate error response if needed.
// Rely on Renderer for JSON response.
func (s *SubjectLabHandler[T]) GetSubjectLabs(w http.ResponseWriter, r *http.Request) {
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
	subjectLabs, err := s.SubjectLabClient.ReadAll()
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	subjectLabPtr, err := s.SubjectLabClient.GetSubjectLabPtr(&subjectLabs[len(subjectLabs)-1])
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}
	fmt.Printf("%d", subjectLabPtr.SubjectID)

	if len(subjectLabs) != 0 {
		//lastEvalKey, err = s.SubjectLabClient.GetID((subjectLabs[len(subjectLabs)-1]))
		subjectLabPtr, err = s.SubjectLabClient.GetSubjectLabPtr(&subjectLabs[len(subjectLabs)-1])
		if err != nil {
			render.Render(w, r, ErrServerError(err))
			return
		}
	}
	lastEvalKey = subjectLabPtr.ID
	render.Render(w, r, domain.GetSubjectLabRangeRenderer(subjectLabs, int64(len(subjectLabs)), lastEvalKey))
}

// Handle HTTP GET request for a single subject lab endpoint.
// Send err response if URL params are invalid.
// Send err response if internal errors arise.
// Rely on Renderer for JSON response.
func (s *SubjectLabHandler[T]) GetSubjectLab(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectLabIdUrlParam)

	subjectLabID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectLabIdUrlParam, idParam)))
		return
	}

	subjectLab, err := s.SubjectLabClient.ReadBySubjectID(int64(subjectLabID))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSubjectLabRenderer[T]([]T{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectLabRenderer(subjectLab))
}

// Handle HTTP PATCH request for inserting a single subjectLab into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if subjectLab was successfully updated.
func (handler *SubjectLabHandler[T]) PatchSubjectLab(w http.ResponseWriter, r *http.Request) {
	var subjectlab T

	idParam := chi.URLParam(r, subjectLabIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectLabIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[T](handler.validate, r, &subjectlab)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resSubjectLab, err := handler.SubjectLabClient.Update(id, &subjectlab, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchSubjectLabRenderer(resSubjectLab))
}

// Handle HTTP POST request for inserting a single subjectLab into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if subjetcLab was successfully created.
func (handler *SubjectLabHandler[T]) PostSubjectLab(w http.ResponseWriter, r *http.Request) {
	var subjectlab T

	if errRender := ParsePayloadPOST[T](handler.validate, r, &subjectlab); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resSubjectLab, err := handler.SubjectLabClient.Create(subjectlab)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostSubjectLabRenderer(resSubjectLab))
}
