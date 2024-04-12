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
const medRecordPatchIdUrlParam = "id"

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

// Handle HTTP PATCH request for inserting a single medRecord into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if medRecord was successfully updated.
func (handler *MedRecordHandler) PatchMedRecord(w http.ResponseWriter, r *http.Request) {
	var medRecord domain.MedRecord

	idParam := chi.URLParam(r, medRecordPatchIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", medRecordPatchIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.MedRecord](handler.validate, r, &medRecord)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resMedRecord, err := handler.medrecordClient.Update(id, medRecord, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchRecordRenderer(resMedRecord))
}

// Handle HTTP POST request for inserting a single medRecord into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if medRecord was successfully created.
func (handler *MedRecordHandler) PostMedRecord(w http.ResponseWriter, r *http.Request) {
	var medRecord domain.MedRecord

	if errRender := ParsePayloadPOST[domain.MedRecord](handler.validate, r, &medRecord); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resMedRecord, err := handler.medrecordClient.Create(medRecord)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostRecordRenderer(resMedRecord))
}

func (handler *MedRecordHandler) DeleteMedRecord(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, medRecordPatchIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", medRecordPatchIdUrlParam, idParam)))
		return
	}

	if err := handler.medrecordClient.DeleteByID(id); err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteRecordRenderer())
}
