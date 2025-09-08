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

const SubjectIdentifierRoute = "/subject_identifier"
const subjectIdentifierUrlParam = "subject_id"

type SubjectIdentifierHandler struct {
	subjectIdentifierClient domain.SubjectIdentifierAccessor
	validate                *validator.Validate
}

// Constructs SubjectIdentifierHandler, passing in client for db interaction.
func NewSubjectIdentifierHandler(subjectIdentifierClient domain.SubjectIdentifierAccessor, v *validator.Validate) *SubjectIdentifierHandler {
	return &SubjectIdentifierHandler{
		subjectIdentifierClient: subjectIdentifierClient,
		validate:                v,
	}
}

// Handle HTTP GET request for subjectIdentifier by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *SubjectIdentifierHandler) GetSubjectIdentifier(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectIdentifierUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectIdentifierUrlParam, idParam)))
		return
	}

	subjectIdentifier, err := handler.subjectIdentifierClient.ReadBySubjectID(int64(id))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetSubjectIdentifierRenderer([]domain.SubjectIdentifier{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetSubjectIdentifierRenderer(subjectIdentifier))
}

// Handle HTTP PATCH request for inserting a single subjectIdentifier into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if subjectIdentifier was successfully updated.
func (handler *SubjectIdentifierHandler) PatchSubjectIdentifier(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, subjectIdentifierUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", subjectIdentifierUrlParam, idParam)))
		return
	}

	if !r.URL.Query().Has("queryBy") {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("missing required query param: ?queryBy={non_hispanic_adrc_long_id | hispanic_adrc_long_id | young_onset_adrc_long_id}")))
		return
	}

	var resSubjectIdentifier domain.SubjectIdentifier
	queryBy := r.URL.Query().Get("queryBy")

	switch queryBy {
	case "non_hispanic_adrc_long_id":
		resSubjectIdentifier, err = handler.subjectIdentifierClient.Update(id, "seq_non_hispanic_adrc_long_id")
	case "hispanic_adrc_long_id":
		resSubjectIdentifier, err = handler.subjectIdentifierClient.Update(id, "seq_hispanic_adrc_long_id")
	case "young_onset_adrc_long_id":
		resSubjectIdentifier, err = handler.subjectIdentifierClient.Update(id, "seq_young_onset_adrc_long_id")
	case "down_syndrome_adrc_long_id":
		resSubjectIdentifier, err = handler.subjectIdentifierClient.Update(id, "seq_down_syndrome_adrc_long_id")
	case "autopsy_only_adrc_long_id":
		resSubjectIdentifier, err = handler.subjectIdentifierClient.Update(id, "seq_autopsy_only_adrc_long_id")
	default:
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid query param value (queryBy). Expected: non_hispanic_adrc_long_id | hispanic_adrc_long_id | young_onset_adrc_long_id | down_syndrome_adrc_long_id | autopsy_only_adrc_long_id, Got: %s", queryBy)))
		return
	}

	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchSubjectIdentifierRenderer(resSubjectIdentifier))
}
