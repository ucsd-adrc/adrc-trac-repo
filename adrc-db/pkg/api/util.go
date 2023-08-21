package api

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"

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
// Read API configurations from env vars
// Setup routes with their respective handler functions
// Listen and serve over HTTP upon successful setup
// Exit if unaable to read configs or uncaught http errors occur
func InitializeRouter(msClient domain.DBAccessor, validate *validator.Validate) {
	port, err := strconv.Atoi(os.Getenv("APP_PORT"))
	if err != nil {
		log.Fatal("Invalid APP port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("APP_HOST"), port)

	subjectAccessor := db.NewSubjectClient(msClient)
	subjectHandler := NewSubjectHandler(subjectAccessor, validate)

	r := chi.NewRouter()

	// Route for endpoint: /subject
	r.Route(SubjectRoute, func(r chi.Router) {
		r.Get("/", subjectHandler.GetSubjects)

		r.Get("/{id}", subjectHandler.GetSubject)

		r.Post("/", subjectHandler.PostSubject)
	})

	fmt.Printf("Starting ADRC-DB Service on http://%s\n", addr)
	log.Fatal(http.ListenAndServe(addr, r))
}
