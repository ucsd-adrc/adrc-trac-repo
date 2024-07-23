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

const DWSRoute = "/dws"
const dwsIdUrlParam = "id"
const ReferedDWSRoute = "/subject_referred/dws"

type DWSHandler struct {
	dwsClient domain.DWSAccessor
	validate  *validator.Validate
}

// Constructs DWSHandler, passing in client for db interaction.
func NewDWSHandler(dwsClient domain.DWSAccessor, v *validator.Validate) *DWSHandler {
	return &DWSHandler{
		dwsClient: dwsClient,
		validate:  v,
	}
}

func (a *DWSHandler) GetDWS(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, dwsIdUrlParam)

	dwsID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", dwsIdUrlParam, idParam)))
		return
	}

	dws, err := a.dwsClient.ReadByID(int64(dwsID))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetDWSRenderer([]domain.DWS{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetDWSRenderer([]domain.DWS{dws}))
}

func (a *DWSHandler) GetDWSSubjectReferred(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, dwsIdUrlParam)
	dwsRefID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", dwsIdUrlParam, idParam)))
		return
	}

	data, err := a.dwsClient.FetchDWSSubjectReferred(int64(dwsRefID))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSUBDWSRenderer([]domain.DWSSubjectReferred{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSUBDWSRenderer(data))
}
