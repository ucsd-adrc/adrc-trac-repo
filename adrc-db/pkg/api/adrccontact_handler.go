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

const AdrccontactRoute = "/adrccontact"
const adrccontactIdUrlParam = "id"

type AdrccontactHandler struct {
	adrccontactClient domain.AdrccontactAccessor
	validate          *validator.Validate
}

// Constructs adrccontactHandler, passing in client for db interaction.
func NewAdrccontactHandler(adrccontactClient domain.AdrccontactAccessor, v *validator.Validate) *AdrccontactHandler {
	return &AdrccontactHandler{
		adrccontactClient: adrccontactClient,
		validate:          v,
	}
}

// Handle HTTP GET request for adrccontact by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *AdrccontactHandler) GetAdrccontact(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, adrccontactIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", adrccontactIdUrlParam, idParam)))
		return
	}

	adrccontact, err := handler.adrccontactClient.ReadByID(int64(id))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetAdrccontactRenderer([]domain.Adrccontact{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetAdrccontactRenderer([]domain.Adrccontact{adrccontact}))
}
