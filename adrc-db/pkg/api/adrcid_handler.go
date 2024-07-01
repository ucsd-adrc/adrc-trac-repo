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

const AdrcidRoute = "/adrcid"
const adrcidUrlParam = "subject_id"

type AdrcidHandler struct {
	adrcidClient domain.AdrcidAccessor
	validate     *validator.Validate
}

// Constructs AdrcidHandler, passing in client for db interaction.
func NewAdrcidHandler(adrcidClient domain.AdrcidAccessor, v *validator.Validate) *AdrcidHandler {
	return &AdrcidHandler{
		adrcidClient: adrcidClient,
		validate:     v,
	}
}

// Handle HTTP GET request for adrcid by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *AdrcidHandler) GetAdrcid(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, adrcidUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", adrcidUrlParam, idParam)))
		return
	}

	adrcid, err := handler.adrcidClient.ReadBySubjectID(int64(id))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetAdrcidRenderer([]domain.Adrcid{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetAdrcidRenderer(adrcid))
}

// Handle HTTP PATCH request for inserting a single adrcid into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if adrcid was successfully updated.
func (handler *AdrcidHandler) PatchAdrcid(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, adrcidUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", adrcidUrlParam, idParam)))
		return
	}

	if !r.URL.Query().Has("queryBy") {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("missing required query param: ?queryBy={non_hispanic_adrcid | hispanic_adrcid | young_onset_adrcid}")))
		return
	}

	var resAdrcid domain.Adrcid
	queryBy := r.URL.Query().Get("queryBy")

	switch queryBy {
	case "non_hispanic_adrcid":
		resAdrcid, err = handler.adrcidClient.Update(id, "seq_non_hispanic_adrcid")
	case "hispanic_adrcid":
		resAdrcid, err = handler.adrcidClient.Update(id, "seq_hispanic_adrcid")
	case "young_onset_adrcid":
		resAdrcid, err = handler.adrcidClient.Update(id, "seq_young_onset_adrcid")
	default:
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid query param value (queryBy). Expected: non_hispanic_adrcid | hispanic_adrcid | young_onset_adrcid, Got: %s", queryBy)))
		return
	}

	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchAdrcidRenderer(resAdrcid))
}
