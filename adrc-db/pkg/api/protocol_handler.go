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

// Handle HTTP GET request for range/all protocols endpoint.
// Send err response if query params are invalid
// Send appropriate error response if needed.
// Rely on Renderer for JSON response.
func (s *ProtocolHandler) GetProtocols(w http.ResponseWriter, r *http.Request) {
	var offset, limit, lastEvalKey int
	var err error

	if r.URL.Query().Has(offsetQueryParam) {
		offset, err = strconv.Atoi(r.URL.Query().Get(offsetQueryParam))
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
		limit, err = strconv.Atoi(r.URL.Query().Get(limitQueryParam))
		if limit < 0 {
			render.Render(w, r, ErrInvalidRequest(fmt.Errorf(InvalidLimitParam, limit)))
			return
		}
		if err != nil {
			render.Render(w, r, ErrInvalidRequest(err))
			return
		}
	}

	protocols, total, err := s.protocolClient.ReadRange(offset, limit)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	if len(protocols) != 0 {
		lastEvalKey = protocols[len(protocols)-1].ID
	}
	render.Render(w, r, domain.GetProtocolRangeRenderer(protocols, total, lastEvalKey))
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

// Handle HTTP PATCH request for modifying a single protocol into database.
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

func (handler *ProtocolHandler) PostProtocol(w http.ResponseWriter, r *http.Request) {
	var protocol domain.Protocol

	if errRender := ParsePayloadPOST[domain.Protocol](handler.validate, r, &protocol); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := handler.protocolClient.Create(protocol)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostProtocolRenderer(id))
}


