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

const VisitsRoute = "/visits"
const visitsIdUrlParam = "subject_id"
const visitsPatchIdUrlParam = "id"

type VisitsHandler struct {
	visitsClient domain.VisitsAccessor
	validate     *validator.Validate
}

// Constructs VisitsHandler, passing in client for db interaction.
func NewVisitsHandler(visitsClient domain.VisitsAccessor, v *validator.Validate) *VisitsHandler {
	return &VisitsHandler{
		visitsClient: visitsClient,
		validate:     v,
	}
}

// Handle HTTP GET request for records by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *VisitsHandler) GetVisits(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, visitsIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", visitsIdUrlParam, idParam)))
		return
	}

	visits, err := handler.visitsClient.ReadBySubjectID(int64(subjId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetVisitsRenderer([]domain.Visits{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetVisitsRenderer(visits))
}

// Handle HTTP PATCH request for inserting a single visits into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if visits was successfully updated.
func (handler *VisitsHandler) PatchVisits(w http.ResponseWriter, r *http.Request) {
	var visits domain.Visits

	idParam := chi.URLParam(r, visitsPatchIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", visitsPatchIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.Visits](handler.validate, r, &visits)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resVisits, err := handler.visitsClient.Update(id, visits, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchVisitsRenderer(resVisits))
}

// Handle HTTP POST request for inserting a single visits into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if visits was successfully created.
func (handler *VisitsHandler) PostVisits(w http.ResponseWriter, r *http.Request) {
	var visits domain.Visits

	if errRender := ParsePayloadPOST[domain.Visits](handler.validate, r, &visits); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resVisits, err := handler.visitsClient.Create(visits)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostVisitsRenderer(resVisits))
}

func (handler *VisitsHandler) DeleteVisits(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, visitsPatchIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", visitsPatchIdUrlParam, idParam)))
		return
	}

	if err := handler.visitsClient.DeleteByID(id); err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteVisitsRenderer())
}
