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

const ProtocolRoute = "/protocol"
const protocolIdUrlParam = "id"

type ProtocolHandler struct {
	protocolClient domain.ProtocolAccessor
	validate       *validator.Validate
}

// Constructs ProtocolHandler, passing in client for db interaction.
func NewProtocolHandler(protocolClient domain.ProtocolAccessor, v *validator.Validate) *ProtocolHandler {
	return &ProtocolHandler{
		protocolClient: protocolClient,
		validate:       v,
	}
}

// Handle HTTP GET request for a single protocol endpoint.
// Send err response if URL params are invalid.
// Send err response if internal errors arise.
// Rely on Renderer for JSON response.
func (s *ProtocolHandler) GetProtocol(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, protocolIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", protocolIdUrlParam, idParam)))
		return
	}

	protocol, err := s.protocolClient.ReadByID(id)
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetProtocolRenderer([]domain.Protocol{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetProtocolRenderer([]domain.Protocol{protocol}))
}

// Handle HTTP PATCH request for inserting a single protocol into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if protocol was successfully updated.
func (s *ProtocolHandler) PatchProtocol(w http.ResponseWriter, r *http.Request) {
	var protocol domain.Protocol

	idParam := chi.URLParam(r, protocolIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", protocolIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.Protocol](s.validate, r, &protocol)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resProtocol, err := s.protocolClient.Update(id, protocol, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchProtocolRenderer(resProtocol))
}
