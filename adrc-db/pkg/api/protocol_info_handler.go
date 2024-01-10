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

const ProtocolInfoRoute = "/protocol_info"
const protocolInfoIdUrlParam = "id"

type ProtocolInfoHandler struct {
	protocolInfoClient domain.ProtocolInfoAccessor
	validate           *validator.Validate
}

// Constructs ProtocolInfoHandler, passing in client for db interaction.
func NewProtocolInfoHandler(protocolInfoClient domain.ProtocolInfoAccessor, v *validator.Validate) *ProtocolInfoHandler {
	return &ProtocolInfoHandler{
		protocolInfoClient: protocolInfoClient,
		validate:           v,
	}
}

// Handle HTTP GET request for a single protocol info endpoint.
// Send err response if query params are invalid.
// Send err response if internal errors arise.
// Rely on Renderer for JSON response.
func (s *ProtocolInfoHandler) GetProtocolInfo(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, protocolInfoIdUrlParam)
	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", protocolIdUrlParam, idParam)))
		return
	}

	protocolInfo, err := s.protocolInfoClient.ReadByID(id)
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetProtocolInfoRenderer([]domain.ProtocolInfo{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetProtocolInfoRenderer([]domain.ProtocolInfo{protocolInfo}))
}

// Handle HTTP PATCH request for modifying a single protocol info endpoint.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if protocol was successfully updated.
func (s *ProtocolInfoHandler) PatchProtocolInfo(w http.ResponseWriter, r *http.Request) {
	var protocolInfo domain.ProtocolInfo

	idParam := chi.URLParam(r, protocolInfoIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", protocolInfoIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.ProtocolInfo](s.validate, r, &protocolInfo)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resProtocolInfo, err := s.protocolInfoClient.Update(id, protocolInfo, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchProtocolInfoRenderer(resProtocolInfo))
}
