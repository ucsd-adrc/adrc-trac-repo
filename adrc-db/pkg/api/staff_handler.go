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
func (handler *StaffHandler) GetStaff(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, staffIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", staffIdUrlParam, idParam)))
		return
	}

	staff, err := handler.staffClient.ReadByID(int64(subjId))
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
