package api

import (
	"database/sql"
	"fmt"
	"net/http"

	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const AduserRoute = "/aduser"
const AduserUrlParam = "aduser"

type AduserHandler struct {
	aduserClient domain.AduserAccessor
	validate     *validator.Validate
}

// Constructs AduserHandler, passing in client for db interaction.
func NewAduserHandler(aduserClient domain.AduserAccessor, v *validator.Validate) *AduserHandler {
	return &AduserHandler{
		aduserClient: aduserClient,
		validate:     v,
	}
}

// Handle HTTP GET request for Aduser by aduser.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *AduserHandler) GetAduser(w http.ResponseWriter, r *http.Request) {
	if !r.URL.Query().Has("user") {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("missing required query param: ?user=<username>")))
		return
	}

	user := r.URL.Query().Get("user")

	aduser, err := handler.aduserClient.ReadByAduser(user)
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetAduserRenderer([]domain.Aduser{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetAduserRenderer([]domain.Aduser{aduser}))
}
