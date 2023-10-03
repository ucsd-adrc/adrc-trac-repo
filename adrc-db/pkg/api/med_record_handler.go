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

const MedRecordRoute = "/med_record"
const medRecordIdUrlParam = "subject_id"

type MedRecordHandler struct {
	medrecordClient domain.MedRecordAccessor
	validate        *validator.Validate
}

// Constructs MedRecordHandler, passing in client for db interaction.
func NewMedRecordHandler(medrecordClient domain.MedRecordAccessor, v *validator.Validate) *MedRecordHandler {
	return &MedRecordHandler{
		medrecordClient: medrecordClient,
		validate:        v,
	}
}

// Handle HTTP GET request for records by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *MedRecordHandler) GetRecords(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, medRecordIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", medRecordIdUrlParam, idParam)))
		return
	}

	records, err := handler.medrecordClient.ReadBySubjectID(int64(subjId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetRecordsRenderer([]domain.MedRecord{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetRecordsRenderer(records))
}
