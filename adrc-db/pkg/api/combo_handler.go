package api

import (
	"database/sql"
	"fmt"
	"net/http"
	"strings"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const ComboTblRoute = "/combo"
const comboTblnameUrlParam = "tbl_name"

type ComboTblHandler struct {
	comboTblClient domain.ComboTblAccessor
	validate       *validator.Validate
}

// Constructs ComboTblHandler, passing in client for db interaction.
func NewComboTblHandler(comboTblClient domain.ComboTblAccessor, v *validator.Validate) *ComboTblHandler {
	return &ComboTblHandler{
		comboTblClient: comboTblClient,
		validate:       v,
	}
}

// Handle HTTP GET request for combo table.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *ComboTblHandler) GetComboTbl(w http.ResponseWriter, r *http.Request) {
	tblnameParam := chi.URLParam(r, comboTblnameUrlParam)

	validate_name := strings.HasPrefix(tblnameParam, "combo_")
	if !validate_name {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", comboTblnameUrlParam, tblnameParam)))
		return
	}

	comboTbl, err := handler.comboTblClient.ReadAll(tblnameParam)
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetComboTblRenderer([]domain.ComboTbl{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetComboTblRenderer(comboTbl))
}
