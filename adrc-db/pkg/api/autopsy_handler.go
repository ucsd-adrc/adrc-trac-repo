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

const AutopsyRoute = "/autopsy"
const autopsyIdUrlParam = "id"

type AutopsyHandler struct {
	autopsyClient domain.AutopsyAccessor
	validate      *validator.Validate
}

// Constructs AutopsyHandler, passing in client for db interaction.
func NewAutopsyHandler(autopsyClient domain.AutopsyAccessor, v *validator.Validate) *AutopsyHandler {
	return &AutopsyHandler{
		autopsyClient: autopsyClient,
		validate:      v,
	}
}

func (a *AutopsyHandler) GetAutopsy(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, autopsyIdUrlParam)

	autopsyID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", autopsyIdUrlParam, idParam)))
		return
	}

	autopsy, err := a.autopsyClient.ReadByID(int64(autopsyID))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetAutopsyRenderer([]domain.Autopsy{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetAutopsyRenderer([]domain.Autopsy{autopsy}))
}
