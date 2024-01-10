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

const RecruitmentInfoRoute = "/subject_recruitment"
const recruitmentInfoGetIdUrlParam = "subject_id"
const recruitmentInfoPatchIdUrlParam = "id"

type RecruitmentInfoHandler struct {
	recruitmentInfoClient domain.RecruitmentInfoAccessor
	validate              *validator.Validate
}

// Constructs RecruitmentInfoHandler, passing in client for db interaction.
func NewRecruitmentInfoHandler(recruitmentInfoClient domain.RecruitmentInfoAccessor, v *validator.Validate) *RecruitmentInfoHandler {
	return &RecruitmentInfoHandler{
		recruitmentInfoClient: recruitmentInfoClient,
		validate:              v,
	}
}

// Handle HTTP GET request for recruitmentInfo by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *RecruitmentInfoHandler) GetRecruitmentInfo(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, recruitmentInfoGetIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", recruitmentInfoGetIdUrlParam, idParam)))
		return
	}

	recruitmentInfo, err := handler.recruitmentInfoClient.ReadBySubjectID(int64(subjId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetRecruitmentInfoRenderer([]domain.RecruitmentInfo{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetRecruitmentInfoRenderer(recruitmentInfo))
}

// Handle HTTP POST request for inserting a single recruitmentInfo into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if recruitmentInfo was successfully created.
func (s *RecruitmentInfoHandler) PostRecruitmentInfo(w http.ResponseWriter, r *http.Request) {
	var recruitmentInfo domain.RecruitmentInfo

	if errRender := ParsePayloadPOST[domain.RecruitmentInfo](s.validate, r, &recruitmentInfo); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := s.recruitmentInfoClient.Create(recruitmentInfo)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostRecruitmentInfoRenderer(id))
}

// Handle HTTP PATCH request for inserting a single recruitmentInfo into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if recruitmentInfo was successfully updated.
func (s *RecruitmentInfoHandler) PatchRecruitmentInfo(w http.ResponseWriter, r *http.Request) {
	var recruitmentInfo domain.RecruitmentInfo

	idParam := chi.URLParam(r, recruitmentInfoPatchIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", recruitmentInfoPatchIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.RecruitmentInfo](s.validate, r, &recruitmentInfo)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resRecruitmentInfo, err := s.recruitmentInfoClient.Update(id, recruitmentInfo, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchRecruitmentInfoRenderer(resRecruitmentInfo))
}
