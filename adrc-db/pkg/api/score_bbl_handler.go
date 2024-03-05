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

type ScoreBblHandler struct {
	scoreBblClient domain.ScoreBblAccessor
	validate    *validator.Validate
}

// Constructs ScoreBblHandler, passing in client for db interaction.
func NewScoreBblHandler(scoreBblClient domain.ScoreBblAccessor, v *validator.Validate) *ScoreBblHandler {
	return &ScoreBblHandler{
		scoreBblClient: scoreBblClient,
		validate:    v,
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
