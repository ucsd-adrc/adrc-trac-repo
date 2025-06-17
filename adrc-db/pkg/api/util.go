package api

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"reflect"
	"strconv"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/services"

	"github.com/go-chi/chi/v5/middleware"
)

// Processes query types sent into qa handler's GetQuery
// Returns Middleware fnction to set specified query type into request context
// Usage: for queries that utilize same structs but have different queries, used
//
//	to differentiate between the different queries to store into the struct
func setQueryType(queryType string) func(http.Handler) http.Handler {
	return func(h http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			ctx := context.WithValue(r.Context(), "queryType", queryType)
			h.ServeHTTP(w, r.WithContext(ctx))
		})
	}
}

// Process payloads sent into POST - parsing and validating.
// Parse request body with JSON decoder, dissallowing unknown fields.
// Validate decoded value on validator tags defined in struct T.
// Return renderer with ErrResponse if any issues arise.
func ParsePayloadPOST[T any](validate *validator.Validate, req *http.Request, data *T) render.Renderer {
	d := json.NewDecoder(req.Body)
	d.DisallowUnknownFields()

	if parseErr := d.Decode(&data); parseErr != nil {
		return ErrInvalidRequest(fmt.Errorf(MalformedPayload, parseErr.Error()))
	}

	if validErr := validate.Struct(data); validErr != nil {
		return ErrInvalidRequest(fmt.Errorf(MalformedPayload, validErr.Error()))
	}

	return nil
}

// Process payloads sent into PATCH - parsing and validating.
// Manually parse request body, dissallowing unknown fields.
// Keep track of fieldnames supplied in request, using struct tag for db names.
// Validate decoded value on validator tags defined in struct T.
// -- except fields that validate for "required" / "isdefault".
// -- patch updates only target specific fields, should allow blank fields.
// Return renderer with ErrResponse if any issues arise.
func ParsePayloadPATCH[T any](validate *validator.Validate, req *http.Request, data *T) (render.Renderer, []string) {
	d := json.NewDecoder(req.Body)
	d.DisallowUnknownFields()

	var rawFields map[string]json.RawMessage
	if parseErr := d.Decode(&rawFields); parseErr != nil {
		return ErrInvalidRequest(fmt.Errorf(MalformedPayload, parseErr.Error())), nil
	}

	fields := make([]string, 0, len(rawFields))
	structValues := reflect.ValueOf(data).Elem()
	structTypes := structValues.Type()

	exceptFields := []string{}

	for index := 0; index < structTypes.NumField(); index++ {
		fieldValue := structValues.Field(index)
		fieldType := structTypes.Field(index)
		tags := fieldType.Tag

		fieldName := fieldType.Name
		dbTag := tags.Get("json")
		valTag := tags.Get("validate")

		// validation: allow any missing "required" fields
		if valTag == "required" {
			exceptFields = append(exceptFields, fieldName)
		}

		if dbTag != "" {
			fieldName = dbTag
		}

		rawMsg, ok := rawFields[fieldName]
		if !ok {
			continue
		}

		if err := json.Unmarshal(rawMsg, fieldValue.Addr().Interface()); err != nil {
			return ErrInvalidRequest(fmt.Errorf(MalformedPayload, err.Error())), nil
		}

		fields = append(fields, fieldName)
	}

	if validErr := validate.StructExcept(data, exceptFields...); validErr != nil {
		return ErrInvalidRequest(fmt.Errorf(MalformedPayload, validErr.Error())), nil
	}

	return nil, fields
}

// Initialize validator to be used by main executable
// Will also be reused in "main_test" files to set up infrastructure for tests
// Register any custom validation tags with functions here
// Return singleton Validate to be used throughout project
func InitializeValidator() *validator.Validate {
	validate := validator.New()
	return validate
}

// Initialize RouteClient middleware func that will
// 1. parse adUser from header
// 2. update dbAccessor session (either create or refresh)
// 3. create a copy of the dbAccessor w/ request-specific context (refreshed db conn)
// 4. initialize the endpoint client on a per-request basis using context driven dbAccessor
func InitializeRouteClient[clientAccessor any](psqlClient domain.DBAccessor, clientConstructor func(domain.DBAccessor) clientAccessor) func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			X_aduser := r.Header.Get("X_aduser")
			if X_aduser == "" {
				X_aduser = psqlClient.GetDefaultUser()
			}

			test_header := r.Header.Get("is_test")
			is_test := false
			if test_header != "" {
				parse_val, err := strconv.ParseBool(test_header)
				is_test = parse_val
				if err != nil {
					is_test = false
				}
			}

			newConn, err := psqlClient.UpdateSession(X_aduser, is_test)
			if err != nil {
				http.Error(w, err.Error(), http.StatusUnauthorized)
				return
			}

			log.Printf("InitialiazeRouteClient - Successfully refreshed connection as %s [test mode: %t]", X_aduser, is_test)
			dbContext := context.WithValue(r.Context(), domain.DBConnKey, newConn)

			routeClient := clientConstructor(psqlClient.NewCopyWithContext(dbContext))
			routeContext := context.WithValue(r.Context(), domain.RouteClientKey, routeClient)

			next.ServeHTTP(w, r.WithContext(routeContext))
		})
	}
}

// Generate a generic wrapper handler that will
// 1. grab routeClient from request context (uses a request-specific db conn holding current ADuser in context)
// 2. create a routeHandler
// 3. call passed in handler func using newly created routeHandler
func withClientHandler[clientAccessor any, clientHandler any](
	validate *validator.Validate,
	handlerConstructor func(clientAccessor, *validator.Validate) *clientHandler,
	handlerFunc func(h *clientHandler, w http.ResponseWriter, r *http.Request),
) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		routeClient := r.Context().Value(domain.RouteClientKey).(clientAccessor)
		routeHandler := handlerConstructor(routeClient, validate)

		handlerFunc(routeHandler, w, r)
	}
}

// Initialize chi.router to be used by main executable
// Will also be reused in "main_test" files to set up infrastructure for tests
// Setup routes with their respective handler functions
// Return http Handler (chi Mux) upon successful initialization
// Exit if unable to read configs or uncaught http errors occur
func InitializeRouter(msClient domain.DBAccessor, validate *validator.Validate) *chi.Mux {
	r := chi.NewRouter()

	// Ugly CORS "middleware" to handle CORS headers for browser
	r.Use(func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Add("Access-Control-Allow-Origin", "*")
			w.Header().Add("Access-Control-Allow-Methods", "OPTIONS, GET, POST, PATCH, DELETE")
			w.Header().Add("Access-Control-Allow-Headers", "Content-Type,Accept,Authorization")

			if r.Method == http.MethodOptions {
				w.WriteHeader(http.StatusOK)
				return
			}

			next.ServeHTTP(w, r)
		})
	})

	// Middleware to handle Logging (incomplete)
	// inside should return an http.Handler

	r.Use(middleware.RequestLogger(&logger.HttpLoggerMiddleware{Logger: logger.APILogger}))
	// r.Use(logger.HttpLoggerMiddleware)

	// Route for endpoint: /subject
	r.Route(SubjectRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectAccessor](msClient, db.NewSubjectClient))

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.SubjectAccessor, SubjectHandler](
			validate,
			NewSubjectHandler,
			(*SubjectHandler).GetSubjects,
		))

		r.Get("/{id}", withClientHandler[domain.SubjectAccessor, SubjectHandler](
			validate,
			NewSubjectHandler,
			(*SubjectHandler).GetSubject,
		))

		r.Post("/", withClientHandler[domain.SubjectAccessor, SubjectHandler](
			validate,
			NewSubjectHandler,
			(*SubjectHandler).PostSubject,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectAccessor, SubjectHandler](
			validate,
			NewSubjectHandler,
			(*SubjectHandler).PatchSubject,
		))

		r.Delete("/", withClientHandler[domain.SubjectAccessor, SubjectHandler](
			validate,
			NewSubjectHandler,
			(*SubjectHandler).DeleteAllSubjects,
		))

		r.Delete("/{id}", withClientHandler[domain.SubjectAccessor, SubjectHandler](
			validate,
			NewSubjectHandler,
			(*SubjectHandler).DeleteSubject,
		))
	})

	// Route for endpoint: /subject_recruitment_info
	r.Route(RecruitmentInfoRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.RecruitmentInfoAccessor](msClient, db.NewRecruitmentInfoClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{subject_id}", withClientHandler[domain.RecruitmentInfoAccessor](
			validate,
			NewRecruitmentInfoHandler,
			(*RecruitmentInfoHandler).GetRecruitmentInfo,
		))

		r.Post("/", withClientHandler[domain.RecruitmentInfoAccessor](
			validate,
			NewRecruitmentInfoHandler,
			(*RecruitmentInfoHandler).PostRecruitmentInfo,
		))

		r.Patch("/{id}", withClientHandler[domain.RecruitmentInfoAccessor](
			validate,
			NewRecruitmentInfoHandler,
			(*RecruitmentInfoHandler).PatchRecruitmentInfo,
		))
	})

	// Route for endpoint: /med_record
	r.Route(MedRecordRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.MedRecordAccessor](msClient, db.NewMedRecordClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{subject_id}", withClientHandler[domain.MedRecordAccessor](
			validate,
			NewMedRecordHandler,
			(*MedRecordHandler).GetRecords,
		))

		r.Post("/", withClientHandler[domain.MedRecordAccessor](
			validate,
			NewMedRecordHandler,
			(*MedRecordHandler).PostMedRecord,
		))

		r.Patch("/{id}", withClientHandler[domain.MedRecordAccessor](
			validate,
			NewMedRecordHandler,
			(*MedRecordHandler).PatchMedRecord,
		))

		r.Delete("/{id}", withClientHandler[domain.MedRecordAccessor](
			validate,
			NewMedRecordHandler,
			(*MedRecordHandler).DeleteMedRecord,
		))
	})

	// Route for endpoint: /staff
	r.Route(StaffRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.StaffAccessor](msClient, db.NewStaffClient))

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.StaffAccessor](
			validate,
			NewStaffHandler,
			(*StaffHandler).GetStaff,
		))

		r.Get("/{id}", withClientHandler[domain.StaffAccessor](
			validate,
			NewStaffHandler,
			(*StaffHandler).GetStaffByID,
		))

		r.Patch("/{id}", withClientHandler[domain.StaffAccessor](
			validate,
			NewStaffHandler,
			(*StaffHandler).PatchStaff,
		))

		r.Post("/", withClientHandler[domain.StaffAccessor](
			validate,
			NewStaffHandler,
			(*StaffHandler).PostStaff,
		))
	})

	// Route for endpoint: /protocol
	r.Route(ProtocolRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.ProtocolAccessor](msClient, db.NewProtocolClient))

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.ProtocolAccessor](
			validate,
			NewProtocolHandler,
			(*ProtocolHandler).GetProtocols,
		))

		r.Get("/{id}", withClientHandler[domain.ProtocolAccessor](
			validate,
			NewProtocolHandler,
			(*ProtocolHandler).GetProtocol,
		))

		r.Patch("/{id}", withClientHandler[domain.ProtocolAccessor](
			validate,
			NewProtocolHandler,
			(*ProtocolHandler).PatchProtocol,
		))

		r.Post("/", withClientHandler[domain.ProtocolAccessor](
			validate,
			NewProtocolHandler,
			(*ProtocolHandler).PostProtocol,
		))
	})

	// route for endpoint: /protocol_info
	r.Route(ProtocolInfoRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.ProtocolInfoAccessor](msClient, db.NewProtocolInfoClient))

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{id}", withClientHandler[domain.ProtocolInfoAccessor](
			validate,
			NewProtocolInfoHandler,
			(*ProtocolInfoHandler).GetProtocolInfo,
		))

		r.Patch("/{id}", withClientHandler[domain.ProtocolInfoAccessor](
			validate,
			NewProtocolInfoHandler,
			(*ProtocolInfoHandler).PatchProtocolInfo,
		))
	})

	// Route for endpoint: /subject_referred
	r.Route(SubjectReferredRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectReferredAccessor](msClient, db.NewSubjectReferredClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{id}", withClientHandler[domain.SubjectReferredAccessor](
			validate,
			NewSubjectReferredHandler,
			(*SubjectReferredHandler).GetSubjectReferred,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectReferredAccessor](
			validate,
			NewSubjectReferredHandler,
			(*SubjectReferredHandler).PatchSubjectReferred,
		))

		r.Post("/", withClientHandler[domain.SubjectReferredAccessor](
			validate,
			NewSubjectReferredHandler,
			(*SubjectReferredHandler).PostSubjectReferred,
		))

		r.Delete("/{id}", withClientHandler[domain.SubjectReferredAccessor](
			validate,
			NewSubjectReferredHandler,
			(*SubjectReferredHandler).DeleteSubjectReferred,
		))
	})

	// Route for endpoint: /subject_cognitive
	r.Route(SubjectCognitiveRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectCognitiveAccessor](msClient, db.NewSubjectCognitiveClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.SubjectCognitiveAccessor](
			validate,
			NewSubjectCognitiveHandler,
			(*SubjectCognitiveHandler).GetSubjectCognitives,
		))

		r.Get("/{id}", withClientHandler[domain.SubjectCognitiveAccessor](
			validate,
			NewSubjectCognitiveHandler,
			(*SubjectCognitiveHandler).GetSubjectCognitive,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectCognitiveAccessor](
			validate,
			NewSubjectCognitiveHandler,
			(*SubjectCognitiveHandler).PatchSubjectCognitive,
		))

		r.Post("/", withClientHandler[domain.SubjectCognitiveAccessor](
			validate,
			NewSubjectCognitiveHandler,
			(*SubjectCognitiveHandler).PostSubjectCognitive,
		))
	})

	// Route for endpoint: /score_bbl
	r.Route(ScoreBblRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.ScoreBblAccessor](msClient, db.NewScoreBblClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{subject_id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{subject_id}", withClientHandler[domain.ScoreBblAccessor](
			validate,
			NewScoreBblHandler,
			(*ScoreBblHandler).GetScoreBbl,
		))

		r.Patch("/{id}", withClientHandler[domain.ScoreBblAccessor](
			validate,
			NewScoreBblHandler,
			(*ScoreBblHandler).PatchScoreBbl,
		))

		r.Post("/", withClientHandler[domain.ScoreBblAccessor](
			validate,
			NewScoreBblHandler,
			(*ScoreBblHandler).PostScoreBbl,
		))

		r.Delete("/{id}", withClientHandler[domain.ScoreBblAccessor](
			validate,
			NewScoreBblHandler,
			(*ScoreBblHandler).DeleteScoreBbl,
		))
	})

	// Route for endpoint: /contacts
	r.Route(ContactsRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.ContactsAccessor](msClient, db.NewContactsClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{subject_id}", withClientHandler[domain.ContactsAccessor](
			validate,
			NewContactsHandler,
			(*ContactsHandler).GetContacts,
		))

		r.Patch("/{id}", withClientHandler[domain.ContactsAccessor](
			validate,
			NewContactsHandler,
			(*ContactsHandler).PatchContacts,
		))

		r.Post("/", withClientHandler[domain.ContactsAccessor](
			validate,
			NewContactsHandler,
			(*ContactsHandler).PostContacts,
		))
	})

	// Route for endpoint: /subject_medical
	r.Route(SubjectMedicalRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectMedicalAccessor](msClient, db.NewSubjectMedicalClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{subject_id}", withClientHandler[domain.SubjectMedicalAccessor](
			validate,
			NewSubjectMedicalHandler,
			(*SubjectMedicalHandler).GetSubjectMedical,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectMedicalAccessor](
			validate,
			NewSubjectMedicalHandler,
			(*SubjectMedicalHandler).PatchSubjectMedical,
		))

		r.Post("/", withClientHandler[domain.SubjectMedicalAccessor](
			validate,
			NewSubjectMedicalHandler,
			(*SubjectMedicalHandler).PostSubjectMedical,
		))
	})

	// Route for endpoint: /subject_demographics
	r.Route(SubjectDemographicsRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectDemographicsAccessor](msClient, db.NewSubjectDemographicsClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{id}", withClientHandler[domain.SubjectDemographicsAccessor](
			validate,
			NewSubjectDemographicsHandler,
			(*SubjectDemographicsHandler).GetSubjectDemographics,
		))

		r.Post("/", withClientHandler[domain.SubjectDemographicsAccessor](
			validate,
			NewSubjectDemographicsHandler,
			(*SubjectDemographicsHandler).PostSubjectDemographics,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectDemographicsAccessor](
			validate,
			NewSubjectDemographicsHandler,
			(*SubjectDemographicsHandler).PatchSubjectDemographics,
		))
	})

	// Route for endpoint: /subject_registry
	r.Route(SubjectRegistryRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectRegistryAccessor](msClient, db.NewSubjectRegistryClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.SubjectRegistryAccessor](
			validate,
			NewSubjectRegistryHandler,
			(*SubjectRegistryHandler).GetSubjectRegistry,
		))

		r.Get("/{id}", withClientHandler[domain.SubjectRegistryAccessor](
			validate,
			NewSubjectRegistryHandler,
			(*SubjectRegistryHandler).GetSubjectRegistry,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectRegistryAccessor](
			validate,
			NewSubjectRegistryHandler,
			(*SubjectRegistryHandler).PatchSubjectRegistry,
		))

		r.Post("/{id}", withClientHandler[domain.SubjectRegistryAccessor](
			validate,
			NewSubjectRegistryHandler,
			(*SubjectRegistryHandler).PostSubjectRegistry,
		))
	})

	// Route for endpoint: /subject_lab_mri
	r.Route(SubjectLabMriRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectLabAccessor[domain.SubjectLabMri]](msClient, db.NewSubjectLabClient[domain.SubjectLabMri]))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabMri]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabMri],
			(*SubjectLabHandler[domain.SubjectLabMri]).GetSubjectLabs,
		))

		r.Get("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabMri]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabMri],
			(*SubjectLabHandler[domain.SubjectLabMri]).GetSubjectLab,
		))

		r.Post("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabMri]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabMri],
			(*SubjectLabHandler[domain.SubjectLabMri]).PostSubjectLab,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabMri]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabMri],
			(*SubjectLabHandler[domain.SubjectLabMri]).PatchSubjectLab,
		))
	})

	// Route for endpoint: /subject_lab_lp
	r.Route(SubjectLabLpRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectLabAccessor[domain.SubjectLabLp]](msClient, db.NewSubjectLabClient[domain.SubjectLabLp]))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabLp]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabLp],
			(*SubjectLabHandler[domain.SubjectLabLp]).GetSubjectLabs,
		))

		r.Get("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabLp]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabLp],
			(*SubjectLabHandler[domain.SubjectLabLp]).GetSubjectLab,
		))

		r.Post("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabLp]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabLp],
			(*SubjectLabHandler[domain.SubjectLabLp]).PostSubjectLab,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabLp]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabLp],
			(*SubjectLabHandler[domain.SubjectLabLp]).PatchSubjectLab,
		))
	})
	// Route for endpoint: /subject_lab_pet
	r.Route(SubjectLabPetRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectLabAccessor[domain.SubjectLabPet]](msClient, db.NewSubjectLabClient[domain.SubjectLabPet]))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabPet]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabPet],
			(*SubjectLabHandler[domain.SubjectLabPet]).GetSubjectLabs,
		))

		r.Get("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabPet]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabPet],
			(*SubjectLabHandler[domain.SubjectLabPet]).GetSubjectLab,
		))

		r.Post("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabPet]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabPet],
			(*SubjectLabHandler[domain.SubjectLabPet]).PostSubjectLab,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabPet]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabPet],
			(*SubjectLabHandler[domain.SubjectLabPet]).PatchSubjectLab,
		))
	})
	// Route for endpoint: /subject_lab_pwv
	r.Route(SubjectLabPwvRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectLabAccessor[domain.SubjectLabPwv]](msClient, db.NewSubjectLabClient[domain.SubjectLabPwv]))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabPwv]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabPwv],
			(*SubjectLabHandler[domain.SubjectLabPwv]).GetSubjectLabs,
		))

		r.Get("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabPwv]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabPwv],
			(*SubjectLabHandler[domain.SubjectLabPwv]).GetSubjectLab,
		))

		r.Post("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabPwv]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabPwv],
			(*SubjectLabHandler[domain.SubjectLabPwv]).PostSubjectLab,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabPwv]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabPwv],
			(*SubjectLabHandler[domain.SubjectLabPwv]).PatchSubjectLab,
		))
	})

	// Route for endpoint: /subject_lab_skin
	r.Route(SubjectLabSkinRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectLabAccessor[domain.SubjectLabSkin]](msClient, db.NewSubjectLabClient[domain.SubjectLabSkin]))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabSkin]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabSkin],
			(*SubjectLabHandler[domain.SubjectLabSkin]).GetSubjectLabs,
		))

		r.Get("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabSkin]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabSkin],
			(*SubjectLabHandler[domain.SubjectLabSkin]).GetSubjectLab,
		))

		r.Post("/", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabSkin]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabSkin],
			(*SubjectLabHandler[domain.SubjectLabSkin]).PostSubjectLab,
		))

		r.Patch("/{id}", withClientHandler[domain.SubjectLabAccessor[domain.SubjectLabSkin]](
			validate,
			NewSubjectLabHandler[domain.SubjectLabSkin],
			(*SubjectLabHandler[domain.SubjectLabSkin]).PatchSubjectLab,
		))
	})

	// Route for endpoint: /visits
	r.Route(VisitsRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.VisitsAccessor](msClient, db.NewVisitsClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.VisitsAccessor](
			validate,
			NewVisitsHandler,
			(*VisitsHandler).GetVisits,
		))

		r.Get("/{subject_id}", withClientHandler[domain.VisitsAccessor](
			validate,
			NewVisitsHandler,
			(*VisitsHandler).GetVisits,
		))

		r.Post("/", withClientHandler[domain.VisitsAccessor](
			validate,
			NewVisitsHandler,
			(*VisitsHandler).PostVisits,
		))

		r.Patch("/{id}", withClientHandler[domain.VisitsAccessor](
			validate,
			NewVisitsHandler,
			(*VisitsHandler).PatchVisits,
		))

		r.Delete("/{id}", withClientHandler[domain.VisitsAccessor](
			validate,
			NewVisitsHandler,
			(*VisitsHandler).DeleteVisits,
		))
	})

	// Route for endpoint: /longitudinal
	r.Route(LongitudinalRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.LongitudinalAccessor](msClient, db.NewLongitudinalClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.LongitudinalAccessor](
			validate,
			NewLongitudinalHandler,
			(*LongitudinalHandler).GetLongitudinals,
		))

		r.Get("/{id}", withClientHandler[domain.LongitudinalAccessor](
			validate,
			NewLongitudinalHandler,
			(*LongitudinalHandler).GetLongitudinals,
		))

		r.Patch("/{id}", withClientHandler[domain.LongitudinalAccessor](
			validate,
			NewLongitudinalHandler,
			(*LongitudinalHandler).PatchLongitudinal,
		))

		r.Post("/", withClientHandler[domain.LongitudinalAccessor](
			validate,
			NewLongitudinalHandler,
			(*LongitudinalHandler).PostLongitudinal,
		))

		r.Delete("/{id}", withClientHandler[domain.LongitudinalAccessor](
			validate,
			NewLongitudinalHandler,
			(*LongitudinalHandler).DeleteLongitudinal,
		))
	})

	// Route for endpoint: /autopsy
	r.Route(AutopsyRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.AutopsyAccessor](msClient, db.NewAutopsyClient))

		r.Get("/{id}", withClientHandler[domain.AutopsyAccessor](
			validate,
			NewAutopsyHandler,
			(*AutopsyHandler).GetAutopsy,
		))
	})

	// Route for endpoint: /DWS
	r.Route(DWSRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.DWSAccessor](msClient, db.NewDWSClient))

		r.Get("/{id}", withClientHandler[domain.DWSAccessor](
			validate,
			NewDWSHandler,
			(*DWSHandler).GetDWS,
		))
	})

	// Route for endpoint: /subject_referred/DWS
	r.Route(ReferedDWSRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.DWSAccessor](msClient, db.NewDWSClient))

		r.Get("/{id}", withClientHandler[domain.DWSAccessor](
			validate,
			NewDWSHandler,
			(*DWSHandler).GetDWSSubjectReferred,
		))
	})

	// Route for endpoint: /combo
	r.Route(ComboTblRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.ComboTblAccessor](msClient, db.NewComboTblClient))

		r.Get("/", withClientHandler[domain.ComboTblAccessor](
			validate,
			NewComboTblHandler,
			(*ComboTblHandler).GetComboTbl,
		))
		r.Get("/{tbl_name}", withClientHandler[domain.ComboTblAccessor](
			validate,
			NewComboTblHandler,
			(*ComboTblHandler).GetComboTbl,
		))
	})

	// Route for endpoint: /addendum
	r.Route(AddendumRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.AddendumAccessor](msClient, db.NewAddendumClient))

		r.Get("/{id}", withClientHandler[domain.AddendumAccessor](
			validate,
			NewAddendumHandler,
			(*AddendumHandler).GetAddendum,
		))
	})
	// Route for endpoint: /Participant
	r.Route(ParticipantRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.ParticipantAccessor](msClient, db.NewParticipantClient))

		r.Get("/{id}", withClientHandler[domain.ParticipantAccessor](
			validate,
			NewParticipantHandler,
			(*ParticipantHandler).GetParticipant,
		))
	})

	// Route for endpoint: /ADRCCONTACT
	r.Route(AdrccontactRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.AdrccontactAccessor](msClient, db.NewAdrccontactClient))

		r.Get("/{id}", withClientHandler[domain.AdrccontactAccessor](
			validate,
			NewAdrccontactHandler,
			(*AdrccontactHandler).GetAdrccontact,
		))
	})

	// Route for various query endpoints (starts with /qry_)
	r.Route(QuerySubjectReferredLabCountRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QrySubjectReferredLabCount]](msClient, db.NewQueryClient[domain.QrySubjectReferredLabCount]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QrySubjectReferredLabCount]](
			validate,
			NewQueryHandler[domain.QrySubjectReferredLabCount],
			(*queryHandler[domain.QrySubjectReferredLabCount]).GetQuery,
		))

		r.Get("/{id}", withClientHandler[domain.QueryAccessor[domain.QrySubjectReferredLabCount]](
			validate,
			NewQueryHandler[domain.QrySubjectReferredLabCount],
			(*queryHandler[domain.QrySubjectReferredLabCount]).GetQueryById,
		))
	})

	r.Route(QuerySchedulingBeataRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QrySchedulingBeata]](msClient, db.NewQueryClient[domain.QrySchedulingBeata]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QrySchedulingBeata]](
			validate,
			NewQueryHandler[domain.QrySchedulingBeata],
			(*queryHandler[domain.QrySchedulingBeata]).GetQuery,
		))
	})

	r.Route(QueryBeataAlgorithmRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryBeataAlgorithm]](msClient, db.NewQueryClient[domain.QryBeataAlgorithm]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QryBeataAlgorithm]](
			validate,
			NewQueryHandler[domain.QryBeataAlgorithm],
			(*queryHandler[domain.QryBeataAlgorithm]).GetQuery,
		))
	})

	r.Route(QueryConsentAutopsy, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryConsentAutopsy]](msClient, db.NewQueryClient[domain.QryConsentAutopsy]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QryConsentAutopsy]](
			validate,
			NewQueryHandler[domain.QryConsentAutopsy],
			(*queryHandler[domain.QryConsentAutopsy]).GetQuery,
		))
	})

	r.Route(QuerySubjectLabLPRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QrySubjectLabLP]](msClient, db.NewQueryClient[domain.QrySubjectLabLP]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QrySubjectLabLP]](
			validate,
			NewQueryHandler[domain.QrySubjectLabLP],
			(*queryHandler[domain.QrySubjectLabLP]).GetQuery,
		))
	})

	r.Route(QuerySubjectLabMri, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QrySubjectLabMri]](msClient, db.NewQueryClient[domain.QrySubjectLabMri]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QrySubjectLabMri]](
			validate,
			NewQueryHandler[domain.QrySubjectLabMri],
			(*queryHandler[domain.QrySubjectLabMri]).GetQuery,
		))
	})

	r.Route(QuerySubjectLabPet, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QrySubjectLabPet]](msClient, db.NewQueryClient[domain.QrySubjectLabPet]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QrySubjectLabPet]](
			validate,
			NewQueryHandler[domain.QrySubjectLabPet],
			(*queryHandler[domain.QrySubjectLabPet]).GetQuery,
		))
	})

	r.Route(QueryMailingList, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryMailingList]](msClient, db.NewQueryClient[domain.QryMailingList]))

		r.With(setQueryType("mailingList")).Get("/", withClientHandler[domain.QueryAccessor[domain.QryMailingList]](
			validate,
			NewQueryHandler[domain.QryMailingList],
			(*queryHandler[domain.QryMailingList]).GetQuery,
		))

		r.With(setQueryType("mailingList")).Get("/csv", withClientHandler[domain.QueryAccessor[domain.QryMailingList]](
			validate,
			NewQueryHandler[domain.QryMailingList],
			(*queryHandler[domain.QryMailingList]).GetCSV,
		))
	})

	r.Route(QueryEmailingListActive, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryEmailingList]](msClient, db.NewQueryClient[domain.QryEmailingList]))

		r.With(setQueryType("emailingListActive")).Get("/", withClientHandler[domain.QueryAccessor[domain.QryEmailingList]](
			validate,
			NewQueryHandler[domain.QryEmailingList],
			(*queryHandler[domain.QryEmailingList]).GetQuery,
		))
	})

	r.Route(QueryMailingListHispanic, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryMailingList]](msClient, db.NewQueryClient[domain.QryMailingList]))

		r.With(setQueryType("mailingListHispanic")).Get("/", withClientHandler[domain.QueryAccessor[domain.QryMailingList]](
			validate,
			NewQueryHandler[domain.QryMailingList],
			(*queryHandler[domain.QryMailingList]).GetQuery,
		))

		r.With(setQueryType("mailingListHispanic")).Get("/csv", withClientHandler[domain.QueryAccessor[domain.QryMailingList]](
			validate,
			NewQueryHandler[domain.QryMailingList],
			(*queryHandler[domain.QryMailingList]).GetCSV,
		))
	})

	r.Route(QueryNeuroNotInSDSCRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryNeuroNotEnteredAtSDSC]](msClient, db.NewQueryClient[domain.QryNeuroNotEnteredAtSDSC]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QryNeuroNotEnteredAtSDSC]](
			validate,
			NewQueryHandler[domain.QryNeuroNotEnteredAtSDSC],
			(*queryHandler[domain.QryNeuroNotEnteredAtSDSC]).GetQuery,
		))
	})

	r.Route(QueryCgReferralInfo1, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryCgReferralInfo1]](msClient, db.NewQueryClient[domain.QryCgReferralInfo1]))

		r.With(setQueryType("referrals")).Get("/", withClientHandler[domain.QueryAccessor[domain.QryCgReferralInfo1]](
			validate,
			NewQueryHandler[domain.QryCgReferralInfo1],
			(*queryHandler[domain.QryCgReferralInfo1]).GetCSV,
		))

		r.With(setQueryType("referrals")).Get("/csv", withClientHandler[domain.QueryAccessor[domain.QryCgReferralInfo1]](
			validate,
			NewQueryHandler[domain.QryCgReferralInfo1],
			(*queryHandler[domain.QryCgReferralInfo1]).GetCSV,
		))
	})

	r.Route(QueryOldPendingProtocols, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryOldPendingProtocols]](msClient, db.NewQueryClient[domain.QryOldPendingProtocols]))

		r.Get("/{id}", withClientHandler[domain.QueryAccessor[domain.QryOldPendingProtocols]](
			validate,
			NewQueryHandler[domain.QryOldPendingProtocols],
			(*queryHandler[domain.QryOldPendingProtocols]).GetQueryById,
		))
		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QryOldPendingProtocols]](
			validate,
			NewQueryHandler[domain.QryOldPendingProtocols],
			(*queryHandler[domain.QryOldPendingProtocols]).GetQuery,
		))
	})

	r.Route(QueryEmailingList, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryEmailingList]](msClient, db.NewQueryClient[domain.QryEmailingList]))

		r.With(setQueryType("emailingList")).Get("/", withClientHandler[domain.QueryAccessor[domain.QryEmailingList]](
			validate,
			NewQueryHandler[domain.QryEmailingList],
			(*queryHandler[domain.QryEmailingList]).GetQuery,
		))
	})

	r.Route(QueryEmailingListEBlastsOK, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryEmailingList]](msClient, db.NewQueryClient[domain.QryEmailingList]))

		r.With(setQueryType("emailingListEBlastsOK")).Get("/", withClientHandler[domain.QueryAccessor[domain.QryEmailingList]](
			validate,
			NewQueryHandler[domain.QryEmailingList],
			(*queryHandler[domain.QryEmailingList]).GetQuery,
		))
	})

	r.Route(QueryEmailingListEBlastsOKNoLong, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryEmailingStaff]](msClient, db.NewQueryClient[domain.QryEmailingStaff]))

		r.With(setQueryType("emailingListEBlastsOKNoLong")).Get("/", withClientHandler[domain.QueryAccessor[domain.QryEmailingStaff]](
			validate,
			NewQueryHandler[domain.QryEmailingStaff],
			(*queryHandler[domain.QryEmailingStaff]).GetQuery,
		))
	})

	r.Route(QueryEmailingStaff, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryEmailingStaff]](msClient, db.NewQueryClient[domain.QryEmailingStaff]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QryEmailingStaff]](
			validate,
			NewQueryHandler[domain.QryEmailingStaff],
			(*queryHandler[domain.QryEmailingStaff]).GetQuery,
		))
	})

	r.Route(QuerySubjectContactsList, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QrySubjectsContactsList]](msClient, db.NewQueryClient[domain.QrySubjectsContactsList]))

		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QrySubjectsContactsList]](
			validate,
			NewQueryHandler[domain.QrySubjectsContactsList],
			(*queryHandler[domain.QrySubjectsContactsList]).GetQuery,
		))
	})

	r.Route(QueryNursingLabel, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.QueryAccessor[domain.QryNursingLabel]](msClient, db.NewQueryClient[domain.QryNursingLabel]))

		r.Get("/{id}", withClientHandler[domain.QueryAccessor[domain.QryNursingLabel]](
			validate,
			NewQueryHandler[domain.QryNursingLabel],
			(*queryHandler[domain.QryNursingLabel]).GetQueryByIdAndYrInStudy,
		))
		r.Get("/", withClientHandler[domain.QueryAccessor[domain.QryNursingLabel]](
			validate,
			NewQueryHandler[domain.QryNursingLabel],
			(*queryHandler[domain.QryNursingLabel]).GetQuery,
		))
	})

	// Route for endpoint: /communications_log
	r.Route(CommunicationsLogRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.CommunicationsLogAccessor](msClient, db.NewCommunicationsLogClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.CommunicationsLogAccessor](
			validate,
			NewCommunicationsLogHandler,
			(*CommunicationsLogHandler).GetCommunicationsLog,
		))

		r.Get("/{subject_id}", withClientHandler[domain.CommunicationsLogAccessor](
			validate,
			NewCommunicationsLogHandler,
			(*CommunicationsLogHandler).GetCommunicationsLog,
		))

		r.Patch("/{id}", withClientHandler[domain.CommunicationsLogAccessor](
			validate,
			NewCommunicationsLogHandler,
			(*CommunicationsLogHandler).PatchCommunicationsLog,
		))

		r.Post("/", withClientHandler[domain.CommunicationsLogAccessor](
			validate,
			NewCommunicationsLogHandler,
			(*CommunicationsLogHandler).PostCommunicationsLog,
		))

		r.Delete("/{id}", withClientHandler[domain.CommunicationsLogAccessor](
			validate,
			NewCommunicationsLogHandler,
			(*CommunicationsLogHandler).DeleteCommunicationsLog,
		))
	})

	// Route for endpoint: /subject_identifier
	r.Route(SubjectIdentifierRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.SubjectIdentifierAccessor](msClient, db.NewSubjectIdentifierClient))

		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", withClientHandler[domain.SubjectIdentifierAccessor](
			validate,
			NewSubjectIdentifierHandler,
			(*SubjectIdentifierHandler).GetSubjectIdentifier,
		))

		r.Get("/{subject_id}", withClientHandler[domain.SubjectIdentifierAccessor](
			validate,
			NewSubjectIdentifierHandler,
			(*SubjectIdentifierHandler).GetSubjectIdentifier,
		))

		r.Patch("/{subject_id}", withClientHandler[domain.SubjectIdentifierAccessor](
			validate,
			NewSubjectIdentifierHandler,
			(*SubjectIdentifierHandler).PatchSubjectIdentifier,
		))
	})

	// Route for endpoint: /aduser
	r.Route(AduserRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.AduserAccessor](msClient, db.NewAduserClient))

		r.Get("/", withClientHandler[domain.AduserAccessor](
			validate,
			NewAduserHandler,
			(*AduserHandler).GetAduser,
		))
	})

	// single redcapService instance to be reused by all redcapRecordClients
	redcapService := services.NewRedcapService()

	// Route for endpoint: /redcap_records
	r.Route(RedcapRecordsRoute, func(r chi.Router) {
		r.Use(InitializeRouteClient[domain.RedcapRecordsAccessor](msClient, func(d domain.DBAccessor) domain.RedcapRecordsAccessor {
			return db.NewRedcapRecordsClient(msClient, redcapService)
		}))

		r.Get("/", withClientHandler[domain.RedcapRecordsAccessor](
			validate,
			NewRedcapRecordsHandler,
			(*RedcapRecordsHandler).GetAllRedcapRecords,
		))
	})

	return r
}
