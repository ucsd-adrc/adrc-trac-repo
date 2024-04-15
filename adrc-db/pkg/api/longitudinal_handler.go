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

const LongitudinalRoute = "/longitudinal"
const longitudinalIdUrlParam = "id"

type LongitudinalHandler struct {
	longitudinalClient domain.LongitudinalAccessor
	validate           *validator.Validate
}

// Constructs LongitudinalHandler, passing in client for db interaction.
func NewLongitudinalHandler(longitudinalClient domain.LongitudinalAccessor, v *validator.Validate) *LongitudinalHandler {
	return &LongitudinalHandler{
		longitudinalClient: longitudinalClient,
		validate:           v,
	}
}

// Handle HTTP GET request for longitudinals by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *LongitudinalHandler) GetLongitudinals(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, longitudinalIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", longitudinalIdUrlParam, idParam)))
		return
	}

	longitudinals, err := handler.longitudinalClient.ReadBySubjectID(int64(id))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetLongitudinalRenderer([]domain.Longitudinal{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetLongitudinalRenderer(longitudinals))
}

// Handle HTTP PATCH request for inserting a single longitudinal into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if longitudinal was successfully updated.
func (handler *LongitudinalHandler) PatchLongitudinal(w http.ResponseWriter, r *http.Request) {
	var longitudinal domain.Longitudinal

	idParam := chi.URLParam(r, longitudinalIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", longitudinalIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.Longitudinal](handler.validate, r, &longitudinal)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resLongitudinal, err := handler.longitudinalClient.Update(id, longitudinal, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchLongitudinalRenderer(resLongitudinal))
}

// Handle HTTP POST request for inserting a single longitudinal into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if longitudinal was successfully created.
func (handler *LongitudinalHandler) PostLongitudinal(w http.ResponseWriter, r *http.Request) {
	var longitudinal domain.Longitudinal

	if errRender := ParsePayloadPOST[domain.Longitudinal](handler.validate, r, &longitudinal); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := handler.longitudinalClient.Create(longitudinal)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostLongitudinalRenderer(id))
}

func (handler *LongitudinalHandler) DeleteLongitudinal(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, longitudinalIdUrlParam)

	subjID, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", longitudinalIdUrlParam, idParam)))
		return
	}

	if err := handler.longitudinalClient.DeleteBySubjectID(subjID); err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteRecordRenderer())
}
