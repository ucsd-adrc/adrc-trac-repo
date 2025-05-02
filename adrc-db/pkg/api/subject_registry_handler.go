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

const SubjectRegistryRoute = "/subject_registry"
const subjectRegistryIdUrlParam = "id"

type SubjectRegistryHandler struct {
	subjectRegistryClient domain.SubjectRegistryAccessor
	validate              *validator.Validate
}

// Constructs SubjectRegsitryHandler, passing in client for db interaction.
func NewSubjectRegistryHandler(subjectRegistryClient domain.SubjectRegistryAccessor, v *validator.Validate) *SubjectRegistryHandler {
	return &SubjectRegistryHandler{
		subjectRegistryClient: subjectRegistryClient,
		validate:              v,
	}
}

// Handle HTTP GET request for subjectRegistry by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *SubjectRegistryHandler) GetSubjectRegistry(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectRegistryIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectRegistryIdUrlParam, idParam)))
		return
	}

	queryBy := r.URL.Query().Get("queryBy")

	switch queryBy {
	case "mri":
		form, err := handler.subjectRegistryClient.ReadMriFormByID(int64(id))

		if err != nil {
			if err == sql.ErrNoRows {
				render.Render(w, r, domain.GetMriFormRenderer([]domain.MriScreeningForm{}))
				return
			}
			render.Render(w, r, ErrServerError(err))
			return
		}

		render.Render(w, r, domain.GetMriFormRenderer([]domain.MriScreeningForm{form}))

	case "lp":
		form, err := handler.subjectRegistryClient.ReadLpFormByID(int64(id))

		if err != nil {
			if err == sql.ErrNoRows {
				render.Render(w, r, domain.GetLpFormRenderer([]domain.LpScreeningForm{}))
				return
			}
			render.Render(w, r, ErrServerError(err))
			return
		}

		render.Render(w, r, domain.GetLpFormRenderer([]domain.LpScreeningForm{form}))

	case "pet":
		form, err := handler.subjectRegistryClient.ReadPetFormByID(int64(id))

		if err != nil {
			if err == sql.ErrNoRows {
				render.Render(w, r, domain.GetPetFormRenderer([]domain.PetScreeningForm{}))
				return
			}
			render.Render(w, r, ErrServerError(err))
			return
		}

		render.Render(w, r, domain.GetPetFormRenderer([]domain.PetScreeningForm{form}))

	case "":
		registry, err := handler.subjectRegistryClient.ReadBySubjectID(int64(id))

		if err != nil {
			if err == sql.ErrNoRows {
				render.Render(w, r, domain.GetSubjectRegistryRenderer([]domain.SubjectRegistry{}))
				return
			}
			render.Render(w, r, ErrServerError(err))
			return
		}

		render.Render(w, r, domain.GetSubjectRegistryRenderer(registry))

	default:
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid query param value (queryBy). Expected: mri | lp | pet, Got: %s", queryBy)))
		return
	}
}

// Handle HTTP PATCH request for inserting a single subjectRegistry into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if subjectRegistry was successfully updated.
func (handler *SubjectRegistryHandler) PatchSubjectRegistry(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectRegistryIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectRegistryIdUrlParam, idParam)))
		return
	}

	queryBy := r.URL.Query().Get("queryBy")

	switch queryBy {
	case "mri":
		var mriForm domain.MriScreeningForm

		errRender, fields := ParsePayloadPATCH[domain.MriScreeningForm](handler.validate, r, &mriForm)
		if errRender != nil {
			render.Render(w, r, errRender)
			return
		}

		res, err := handler.subjectRegistryClient.UpdateMriForm(id, mriForm, fields)
		if err != nil {
			render.Render(w, r, ErrServerError(err))
			return
		}

		render.Render(w, r, domain.PatchMriFormRenderer(res))

	case "lp":
		var lpForm domain.LpScreeningForm

		errRender, fields := ParsePayloadPATCH[domain.LpScreeningForm](handler.validate, r, &lpForm)
		if errRender != nil {
			render.Render(w, r, errRender)
			return
		}

		res, err := handler.subjectRegistryClient.UpdateLpForm(id, lpForm, fields)
		if err != nil {
			render.Render(w, r, ErrServerError(err))
			return
		}

		render.Render(w, r, domain.PatchLpFormRenderer(res))

	case "pet":
		var petForm domain.PetScreeningForm

		errRender, fields := ParsePayloadPATCH[domain.PetScreeningForm](handler.validate, r, &petForm)
		if errRender != nil {
			render.Render(w, r, errRender)
			return
		}

		res, err := handler.subjectRegistryClient.UpdatePetForm(id, petForm, fields)
		if err != nil {
			render.Render(w, r, ErrServerError(err))
			return
		}

		render.Render(w, r, domain.PatchPetFormRenderer(res))

	case "":
		var subjectRegistry domain.SubjectRegistry

		errRender, fields := ParsePayloadPATCH[domain.SubjectRegistry](handler.validate, r, &subjectRegistry)
		if errRender != nil {
			render.Render(w, r, errRender)
			return
		}

		resSubjectRegistry, err := handler.subjectRegistryClient.Update(id, subjectRegistry, fields)
		if err != nil {
			render.Render(w, r, ErrServerError(err))
			return
		}

		render.Render(w, r, domain.PatchSubjectRegistryRenderer(resSubjectRegistry))

	default:
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid query param value (queryBy). Expected: mri | lp | pet, Got: %s", queryBy)))
		return
	}
}

// Handle HTTP POST request for inserting a single subjectRegistry into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if subjectRegistry was successfully created.
func (handler *SubjectRegistryHandler) PostSubjectRegistry(w http.ResponseWriter, r *http.Request) {
	var subjectRegistry domain.SubjectRegistry

	if errRender := ParsePayloadPOST[domain.SubjectRegistry](handler.validate, r, &subjectRegistry); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := handler.subjectRegistryClient.Create(subjectRegistry)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostSubjectRegistryRenderer(id))
}
