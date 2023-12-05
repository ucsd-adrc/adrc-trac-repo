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
func (handler *StaffHandler) GetStaffByID(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, staffIdUrlParam)

	staffId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", staffIdUrlParam, idParam)))
		return
	}

	staff, err := handler.staffClient.ReadByID(int64(staffId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetStaffRenderer([]domain.Staff{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetStaffRenderer(staff))
}


// Handle HTTP GET request for range/all staff endpoint.
// Send err response if query params are invalid
// Send appropriate error response if needed.
// Rely on Renderer for JSON response.
func (handler *StaffHandler) GetStaff(w http.ResponseWriter, r *http.Request) {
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

	staff, total, err := handler.staffClient.ReadRange(offset, limit)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	if len(staff) != 0 {
		lastEvalKey = staff[len(staff)-1].ID
	}
	render.Render(w, r, domain.GetStaffRangeRenderer(staff, total, lastEvalKey))
}
