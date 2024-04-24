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

const StaffRoute = "/staff"
const staffIdUrlParam = "id"

type StaffHandler struct {
	staffClient domain.StaffAccessor
	validate    *validator.Validate
}

// Constructs StaffHandler, passing in client for db interaction.
func NewStaffHandler(staffClient domain.StaffAccessor, v *validator.Validate) *StaffHandler {
	return &StaffHandler{
		staffClient: staffClient,
		validate:    v,
	}
}

// Handle HTTP GET request for staff by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (s *StaffHandler) GetStaffByID(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, staffIdUrlParam)

	staffId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", staffIdUrlParam, idParam)))
		return
	}

	staff, err := s.staffClient.ReadByID(int64(staffId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetStaffRenderer([]domain.Staff{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetStaffRenderer([]domain.Staff{staff}))
}

// Handle HTTP GET request for range/all staff endpoint.
// Send err response if query params are invalid
// Send appropriate error response if needed.
// Rely on Renderer for JSON response.
func (s *StaffHandler) GetStaff(w http.ResponseWriter, r *http.Request) {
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

	staff, total, err := s.staffClient.ReadRange(offset, limit)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	if len(staff) != 0 {
		lastEvalKey = staff[len(staff)-1].ID
	}
	render.Render(w, r, domain.GetStaffRangeRenderer(staff, total, lastEvalKey))
}

// Handle HTTP PATCH request for inserting a single staff into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if protocol was successfully updated.
func (s *StaffHandler) PatchStaff(w http.ResponseWriter, r *http.Request) {
	var staff domain.Staff

	idParam := chi.URLParam(r, staffIdUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", staffIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.Staff](s.validate, r, &staff)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resStaff, err := s.staffClient.Update(int64(id), staff, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchStaffRenderer(resStaff))
}

// Handle HTTP POST request for inserting a single staff into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if staff was successfully created.
func (handler *StaffHandler) PostStaff(w http.ResponseWriter, r *http.Request) {
	var staff domain.Staff

	if errRender := ParsePayloadPOST[domain.Staff](handler.validate, r, &staff); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	id, err := handler.staffClient.Create(staff)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostStaffRenderer(id))
}
