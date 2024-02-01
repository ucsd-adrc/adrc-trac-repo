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

func (a *AutopsyHandler) GetAutopsies(w http.ResponseWriter, r *http.Request) {
	var offset, limit, lastEvalKey int64
	var err error

	if r.URL.Query().Has(offsetQueryParam) {
		offset, err = strconv.ParseInt(r.URL.Query().Get(offsetQueryParam), 10, 64)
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
		limit, err = strconv.ParseInt(r.URL.Query().Get(limitQueryParam), 10, 64)
		if limit < 0 {
			render.Render(w, r, ErrInvalidRequest(fmt.Errorf(InvalidLimitParam, limit)))
			return
		}
		if err != nil {
			render.Render(w, r, ErrInvalidRequest(err))
			return
		}
	}

	autopsies, total, err := a.autopsyClient.ReadRange(offset, limit)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	if len(autopsies) != 0 {
		lastEvalKey = autopsies[len(autopsies)-1].ID
	}
	render.Render(w, r, domain.GetAutopsyRangeRenderer(autopsies, total, lastEvalKey))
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

func (a *AutopsyHandler) PostAutopsy(w http.ResponseWriter, r *http.Request) {
	var autopsy domain.Autopsy

	if errRender := ParsePayloadPOST[domain.Autopsy](a.validate, r, &autopsy); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := a.autopsyClient.Create(autopsy)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostAutopsyRenderer(id))
}

func (a *AutopsyHandler) PatchAutopsy(w http.ResponseWriter, r *http.Request) {
	var autopsy domain.Autopsy

	idParam := chi.URLParam(r, autopsyIdUrlParam)

	autopsyID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", autopsyIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.Autopsy](a.validate, r, &autopsy)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resAutopsy, err := a.autopsyClient.Update(int64(autopsyID), autopsy, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchAutopsyRenderer(resAutopsy))
}

func (a *AutopsyHandler) DeleteAutopsy(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, autopsyIdUrlParam)

	autopsyID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s", autopsyIdUrlParam)))
		return
	}

	err = a.autopsyClient.DeleteByID(int64(autopsyID))
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteAutopsyRenderer())
}

func (a *AutopsyHandler) DeleteAllAutopsies(w http.ResponseWriter, r *http.Request) {
	err := a.autopsyClient.DeleteAll()
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteAutopsyRenderer())
}
