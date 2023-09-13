package api

import (
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

// Process payloads sent into POST - parsing and validating.
// Parse request body with JSON decoder, dissallowing unknown fields.
// Validate decoded value on validator tags defined in struct T.
// Return renderer with ErrResponse if any issues arise.
func ParsePayloadPOST[T any](validate *validator.Validate, req *http.Request, data *T) render.Renderer {
	d := json.NewDecoder(req.Body)
	d.DisallowUnknownFields()

	if parseErr := d.Decode(&data); parseErr != nil {
		return ErrInvalidRequest(fmt.Errorf("%s %s", MalformedPostPayload, parseErr.Error()))
	}

	if validErr := validate.Struct(data); validErr != nil {
		return ErrInvalidRequest(fmt.Errorf("%s %s", MalformedPostPayload, validErr.Error()))
	}

	return nil
}

// Initialize validator to be used by main executable
// Will also be reused in "main_test" files to set up infrastructure for tests
// Register any custom validation tags with functions here
// Return singleton Validate to be used throughout project
func InitializeValidator() *validator.Validate {
	validate := validator.New()
	return validate
}

// Initialize chi.router to be used by main executable
// Will also be reused in "main_test" files to set up infrastructure for tests
// Setup routes with their respective handler functions
// Return http Handler (chi Mux) upon successful initialization
// Exit if unable to read configs or uncaught http errors occur
func InitializeRouter(msClient domain.DBAccessor, validate *validator.Validate) *chi.Mux {
	subjectClient := db.NewSubjectClient(msClient)
	subjectHandler := NewSubjectHandler(subjectClient, validate)

	medrecordClient := db.NewMedRecordClient(msClient)
	medrecordHandler := NewMedRecordHandler(medrecordClient, validate)

	staffClient := db.NewStaffClient(msClient)
	staffHandler := NewStaffHandler(staffClient, validate)

	r := chi.NewRouter()

	// Ugly CORS "middleware" to handle CORS headers for browser
	r.Use(func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Add("Access-Control-Allow-Origin", "*")

			next.ServeHTTP(w, r)
		})
	})

	// Route for endpoint: /subject
	r.Route(SubjectRoute, func(r chi.Router) {
		r.Get("/", subjectHandler.GetSubjects)

		r.Get("/{id}", subjectHandler.GetSubject)

		r.Post("/", subjectHandler.PostSubject)

		r.Delete("/", subjectHandler.DeleteAllSubjects)

		r.Delete("/{id}", subjectHandler.DeleteSubject)
	})

	// Route for endpoint: /med_record
	r.Route(MedRecordRoute, func(r chi.Router) {
		r.Get("/{subject_id}", medrecordHandler.GetRecords)
	})

	// Route for endpoint: /staff
	r.Route(StaffRoute, func(r chi.Router) {
		r.Get("/{id}", staffHandler.GetStaff)
	})

	return r
}
