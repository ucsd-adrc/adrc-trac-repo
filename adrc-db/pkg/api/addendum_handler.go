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

const AddendumRoute = "/addendum"
const addendumIdUrlParam = "id"

type AddendumHandler struct {
	addendumClient domain.AddendumAccessor
	validate       *validator.Validate
}

// Constructs AddendumHandler, passing in client for db interaction.
func NewAddendumHandler(addendumClient domain.AddendumAccessor, v *validator.Validate) *AddendumHandler {
	return &AddendumHandler{
		addendumClient: addendumClient,
		validate:       v,
	}
}

// Handle HTTP GET request for addendum by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *AddendumHandler) GetAddendum(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, addendumIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", addendumIdUrlParam, idParam)))
		return
	}

	addendum, err := handler.addendumClient.ReadByID(int64(id))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetAddendumRenderer([]domain.Addendum{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetAddendumRenderer([]domain.Addendum{addendum}))
}
