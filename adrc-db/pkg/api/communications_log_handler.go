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

const CommunicationsLogRoute = "/communications_log"
const communicationsLogUrlParam = "subject_id"
const communicationsLogIdUrlParam = "id"

type CommunicationsLogHandler struct {
	communicationsLogClient domain.CommunicationsLogAccessor
	validate                *validator.Validate
}

// Constructs CommunicationsLogHandler, passing in client for db interaction.
func NewCommunicationsLogHandler(communicationsLogClient domain.CommunicationsLogAccessor, v *validator.Validate) *CommunicationsLogHandler {
	return &CommunicationsLogHandler{
		communicationsLogClient: communicationsLogClient,
		validate:                v,
	}
}

// Handle HTTP GET request for communicationsLog by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *CommunicationsLogHandler) GetCommunicationsLog(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, communicationsLogUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", communicationsLogUrlParam, idParam)))
		return
	}

	communicationsLog, err := handler.communicationsLogClient.ReadBySubjectID(int64(id))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetCommunicationsLogRenderer([]domain.CommunicationsLog{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetCommunicationsLogRenderer(communicationsLog))
}

// Handle HTTP PATCH request for inserting a single communicationsLog into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if communicationsLog was successfully updated.
func (handler *CommunicationsLogHandler) PatchCommunicationsLog(w http.ResponseWriter, r *http.Request) {
	var communicationsLog domain.CommunicationsLog

	idParam := chi.URLParam(r, communicationsLogIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", communicationsLogIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.CommunicationsLog](handler.validate, r, &communicationsLog)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resCommunicationsLog, err := handler.communicationsLogClient.Update(id, communicationsLog, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchCommunicationsLogRenderer(resCommunicationsLog))
}

// Handle HTTP POST request for inserting a single communicationsLog into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if communicationsLog was successfully created.
func (handler *CommunicationsLogHandler) PostCommunicationsLog(w http.ResponseWriter, r *http.Request) {
	var communicationsLog domain.CommunicationsLog

	if errRender := ParsePayloadPOST[domain.CommunicationsLog](handler.validate, r, &communicationsLog); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resCommunicationsLog, err := handler.communicationsLogClient.Create(communicationsLog)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostCommunicationsLogRenderer(resCommunicationsLog))
}

func (handler *CommunicationsLogHandler) DeleteCommunicationsLog(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, communicationsLogIdUrlParam)

	ID, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", communicationsLogIdUrlParam, idParam)))
		return
	}

	if err := handler.communicationsLogClient.DeleteByID(ID); err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteCommunicationsLogRenderer())
}
