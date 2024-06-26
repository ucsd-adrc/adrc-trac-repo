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

const ScoreBblRoute = "/score_bbl"
const ScoreBblIdUrlParam = "subject_id"
const ScoreBblPatchIdUrlParam = "id"
const ScoreBblDeleteIdUrlParam = "id"

type ScoreBblHandler struct {
	scoreBblClient domain.ScoreBblAccessor
	validate       *validator.Validate
}

// Constructs ScoreBblHandler, passing in client for db interaction.
func NewScoreBblHandler(scoreBblClient domain.ScoreBblAccessor, v *validator.Validate) *ScoreBblHandler {
	return &ScoreBblHandler{
		scoreBblClient: scoreBblClient,
		validate:       v,
	}
}

// Handle HTTP GET request for scoreBbl by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *ScoreBblHandler) GetScoreBbl(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, ScoreBblIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", ScoreBblIdUrlParam, idParam)))
		return
	}

	scoreBbl, err := handler.scoreBblClient.ReadBySubjectID(int64(subjId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetScoreBblRenderer([]domain.ScoreBbl{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetScoreBblRenderer(scoreBbl))
}

// Handle HTTP PATCH request for inserting a single scoreBbl into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if scoreBbl was successfully updated.
func (handler *ScoreBblHandler) PatchScoreBbl(w http.ResponseWriter, r *http.Request) {
	var scoreBbl domain.ScoreBbl

	idParam := chi.URLParam(r, ScoreBblPatchIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", ScoreBblPatchIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.ScoreBbl](handler.validate, r, &scoreBbl)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resScoreBbl, err := handler.scoreBblClient.Update(id, scoreBbl, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchScoreBblRenderer(resScoreBbl))
}

// Handle HTTP POST request for inserting a single scoreBbl into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if scoreBbl was successfully created.
func (handler *ScoreBblHandler) PostScoreBbl(w http.ResponseWriter, r *http.Request) {
	var scoreBbl domain.ScoreBbl

	if errRender := ParsePayloadPOST[domain.ScoreBbl](handler.validate, r, &scoreBbl); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resScoreBbl, err := handler.scoreBblClient.Create(scoreBbl)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostScoreBblRenderer(resScoreBbl))
}

func (handler *ScoreBblHandler) DeleteScoreBbl(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, ScoreBblDeleteIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s", ScoreBblDeleteIdUrlParam)))
		return
	}

	err = handler.scoreBblClient.Delete(int64(id))
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteScoreBblRenderer())
}
