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
	medrecordClient := db.NewMedRecordClient(msClient)
	medrecordHandler := NewMedRecordHandler(medrecordClient, validate)

	staffClient := db.NewStaffClient(msClient)
	staffHandler := NewStaffHandler(staffClient, validate)

	protocolClient := db.NewProtocolClient(msClient)
	protocolHandler := NewProtocolHandler(protocolClient, validate)

	protocolInfoClient := db.NewProtocolInfoClient(msClient)
	protocolInfoHandler := NewProtocolInfoHandler(protocolInfoClient, validate)

	subjectReferredClient := db.NewSubjectReferredClient(msClient)
	subjectReferredHandler := NewSubjectReferredHandler(subjectReferredClient, validate)

	subjectCognitiveClient := db.NewSubjectCognitiveClient(msClient)
	subjectCognitiveHandler := NewSubjectCognitiveHandler(subjectCognitiveClient, validate)

	scoreBblClient := db.NewScoreBblClient(msClient)
	scoreBblHandler := NewScoreBblHandler(scoreBblClient, validate)

	contactsClient := db.NewContactsClient(msClient)
	contactsHandler := NewContactsHandler(contactsClient, validate)

	subjectMedicalClient := db.NewSubjectMedicalClient(msClient)
	subjectMedicalHandler := NewSubjectMedicalHandler(subjectMedicalClient, validate)

	subjectDemographicsClient := db.NewSubjectDemographicsClient(msClient)
	subjectDemographicsHandler := NewSubjectDemographicsHandler(subjectDemographicsClient, validate)

	subjectRegistryClient := db.NewSubjectRegistryClient(msClient)
	subjectRegistryHandler := NewSubjectRegistryHandler(subjectRegistryClient, validate)

	subjectLabMriClient := db.NewSubjectLabClient[domain.SubjectLabMri](msClient)
	subjectLabLpClient := db.NewSubjectLabClient[domain.SubjectLabLp](msClient)
	subjectLabPetClient := db.NewSubjectLabClient[domain.SubjectLabPet](msClient)
	subjectLabPwvClient := db.NewSubjectLabClient[domain.SubjectLabPwv](msClient)
	subjectLabMriHandler := NewSubjectLabHandler(subjectLabMriClient, validate)
	subjectLabLpHandler := NewSubjectLabHandler(subjectLabLpClient, validate)
	subjectLabPetHandler := NewSubjectLabHandler(subjectLabPetClient, validate)
	subjectLabPwvHandler := NewSubjectLabHandler(subjectLabPwvClient, validate)

	visitsClient := db.NewVisitsClient(msClient)
	visitsHandler := NewVisitsHandler(visitsClient, validate)

	longitudinalClient := db.NewLongitudinalClient(msClient)
	longitudinalHandler := NewLongitudinalHandler(longitudinalClient, validate)

	autopsyClient := db.NewAutopsyClient(msClient)
	autopsyHandler := NewAutopsyHandler(autopsyClient, validate)

	comboTblClient := db.NewComboTblClient(msClient)
	comboTblHandler := NewComboTblHandler(comboTblClient, validate)

	dwsClient := db.NewDwsClient(msClient)
	DWSHandler := NewDWSHandler(dwsClient, validate)

	addendumClient := db.NewAddendumClient(msClient)
	addendumHandler := NewAddendumHandler(addendumClient, validate)

	participantClient := db.NewParticipantClient(msClient)
	ParticipantHandler := NewParticipantHandler(participantClient, validate)

	communicationsLogClient := db.NewCommunicationsLogClient(msClient)
	communicationsLogHandler := NewCommunicationsLogHandler(communicationsLogClient, validate)

	subjectIdentifierClient := db.NewSubjectIdentifierClient(msClient)
	subjectIdentifierHandler := NewSubjectIdentifierHandler(subjectIdentifierClient, validate)

	aduserClient := db.NewAduserClient(msClient)
	aduserHandler := NewAduserHandler(aduserClient, validate)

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
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{subject_id}", medrecordHandler.GetRecords)

		r.Post("/", medrecordHandler.PostMedRecord)

		r.Patch("/{id}", medrecordHandler.PatchMedRecord)

		r.Delete("/{id}", medrecordHandler.DeleteMedRecord)
	})

	// Route for endpoint: /staff
	r.Route(StaffRoute, func(r chi.Router) {
		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", staffHandler.GetStaff)

		r.Get("/{id}", staffHandler.GetStaffByID)

		r.Patch("/{id}", staffHandler.PatchStaff)

		r.Post("/", staffHandler.PostStaff)
	})

	// Route for endpoint: /protocol
	r.Route(ProtocolRoute, func(r chi.Router) {
		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", protocolHandler.GetProtocols)

		r.Get("/{id}", protocolHandler.GetProtocol)

		r.Patch("/{id}", protocolHandler.PatchProtocol)
	})

	// route for endpoint: /protocol_info
	r.Route(ProtocolInfoRoute, func(r chi.Router) {
		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{id}", protocolInfoHandler.GetProtocolInfo)

		r.Patch("/{id}", protocolInfoHandler.PatchProtocolInfo)
	})

	// Route for endpoint: /subject_referred
	r.Route(SubjectReferredRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{id}", subjectReferredHandler.GetSubjectReferred)

		r.Patch("/{id}", subjectReferredHandler.PatchSubjectReferred)

		r.Post("/", subjectReferredHandler.PostSubjectReferred)

		r.Delete("/{id}", subjectReferredHandler.DeleteSubjectReferred)
	})

	// Route for endpoint: /subject_cognitive
	r.Route(SubjectCognitiveRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", subjectCognitiveHandler.GetSubjectCognitives)

		r.Get("/{id}", subjectCognitiveHandler.GetSubjectCognitive)

		r.Patch("/{id}", subjectCognitiveHandler.PatchSubjectCognitive)

		r.Post("/", subjectCognitiveHandler.PostSubjectCognitive)
	})

	// Route for endpoint: /score_bbl
	r.Route(ScoreBblRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{subject_id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{subject_id}", scoreBblHandler.GetScoreBbl)

		r.Patch("/{id}", scoreBblHandler.PatchScoreBbl)

		r.Post("/", scoreBblHandler.PostScoreBbl)

		r.Delete("/{id}", scoreBblHandler.DeleteScoreBbl)
	})

	// Route for endpoint: /contacts
	r.Route(ContactsRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{subject_id}", contactsHandler.GetContacts)

		r.Patch("/{id}", contactsHandler.PatchContacts)

		r.Post("/", contactsHandler.PostContacts)
	})

	// Route for endpoint: /subject_medical
	r.Route(SubjectMedicalRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{subject_id}", subjectMedicalHandler.GetSubjectMedical)

		r.Patch("/{id}", subjectMedicalHandler.PatchSubjectMedical)

		r.Post("/", subjectMedicalHandler.PostSubjectMedical)
	})

	// Route for endpoint: /subject_demographics
	r.Route(SubjectDemographicsRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/{id}", subjectDemographicsHandler.GetSubjectDemographics)

		r.Post("/", subjectDemographicsHandler.PostSubjectDemographics)

		r.Patch("/{id}", subjectDemographicsHandler.PatchSubjectDemographics)
	})

	// Route for endpoint: /subject_registry
	r.Route(SubjectRegistryRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", subjectRegistryHandler.GetSubjectRegistry)

		r.Get("/{id}", subjectRegistryHandler.GetSubjectRegistry)

		r.Patch("/{id}", subjectRegistryHandler.PatchSubjectRegistry)

		r.Post("/{id}", subjectRegistryHandler.PostSubjectRegistry)
	})

	// Route for endpoint: /subject_lab_mri
	r.Route(SubjectLabMriRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", subjectLabMriHandler.GetSubjectLabs)

		r.Get("/{id}", subjectLabMriHandler.GetSubjectLab)

		r.Post("/", subjectLabMriHandler.PostSubjectLab)

		r.Patch("/{id}", subjectLabMriHandler.PatchSubjectLab)
	})
	// Route for endpoint: /subject_lab_lp
	r.Route(SubjectLabLpRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", subjectLabLpHandler.GetSubjectLabs)

		r.Get("/{id}", subjectLabLpHandler.GetSubjectLab)

		r.Post("/", subjectLabLpHandler.PostSubjectLab)

		r.Patch("/{id}", subjectLabLpHandler.PatchSubjectLab)
	})
	// Route for endpoint: /subject_lab_pet
	r.Route(SubjectLabPetRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", subjectLabPetHandler.GetSubjectLabs)

		r.Get("/{id}", subjectLabPetHandler.GetSubjectLab)

		r.Post("/", subjectLabPetHandler.PostSubjectLab)

		r.Patch("/{id}", subjectLabPetHandler.PatchSubjectLab)
	})
	// Route for endpoint: /subject_lab_pwv
	r.Route(SubjectLabPwvRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", subjectLabPwvHandler.GetSubjectLabs)

		r.Get("/{id}", subjectLabPwvHandler.GetSubjectLab)

		r.Post("/", subjectLabPwvHandler.PostSubjectLab)

		r.Patch("/{id}", subjectLabPwvHandler.PatchSubjectLab)
	})

	// Route for endpoint: /visits
	r.Route(VisitsRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", visitsHandler.GetVisits)

		r.Get("/{subject_id}", visitsHandler.GetVisits)

		r.Post("/", visitsHandler.PostVisits)

		r.Patch("/{id}", visitsHandler.PatchVisits)

		r.Delete("/{id}", visitsHandler.DeleteVisits)
	})

	// Route for endpoint: /longitudinal
	r.Route(LongitudinalRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", longitudinalHandler.GetLongitudinals)

		r.Get("/{id}", longitudinalHandler.GetLongitudinals)

		r.Patch("/{id}", longitudinalHandler.PatchLongitudinal)

		r.Post("/", longitudinalHandler.PostLongitudinal)

		r.Delete("/{id}", longitudinalHandler.DeleteLongitudinal)
	})

	// Route for endpoint: /autopsy
	r.Route(AutopsyRoute, func(r chi.Router) {
		r.Get("/{id}", autopsyHandler.GetAutopsy)
	})

	// Route for endpoint: /DWS
	r.Route(DWSRoute, func(r chi.Router) {
		r.Get("/{id}", DWSHandler.GetDWS)
	})

	// Route for endpoint: /subject_referred/DWS
	r.Route(ReferedDWSRoute, func(r chi.Router) {
		r.Get("/{id}", DWSHandler.GetDWSSubjectReferred)
	})

	// Route for endpoint: /combo
	r.Route(ComboTblRoute, func(r chi.Router) {
		r.Get("/", comboTblHandler.GetComboTbl)
		r.Get("/{tbl_name}", comboTblHandler.GetComboTbl)
	})

	// Route for endpoint: /addendum
	r.Route(AddendumRoute, func(r chi.Router) {
		r.Get("/{id}", addendumHandler.GetAddendum)
	})
	// Route for endpoint: /Participant
	r.Route(ParticipantRoute, func(r chi.Router) {
		r.Get("/{id}", ParticipantHandler.GetParticipant)
	})

	// Route for various query endpoints (starts with /qry_)
	qrySubjectReferredLabCountsClient := db.NewQueryClient[domain.QrySubjectReferredLabCount](msClient)
	qrySubjectReferredLabCountsHandler := NewQueryHandler[domain.QrySubjectReferredLabCount](qrySubjectReferredLabCountsClient, validate)
	r.Route(QuerySubjectReferredLabCountRoute, func(r chi.Router) {
		r.Get("/", qrySubjectReferredLabCountsHandler.GetQuery)
		r.Get("/{id}", qrySubjectReferredLabCountsHandler.GetQueryById)
	})

	qrySchedulingBeataClient := db.NewQueryClient[domain.QrySchedulingBeata](msClient)
	qrySchedulingBeataHandler := NewQueryHandler[domain.QrySchedulingBeata](qrySchedulingBeataClient, validate)
	r.Route(QuerySchedulingBeataRoute, func(r chi.Router) {
		r.Get("/", qrySchedulingBeataHandler.GetQuery)
	})

	qryBeataAlgorithmClient := db.NewQueryClient[domain.QryBeataAlgorithm](msClient)
	qryBeataAlgorithmHandler := NewQueryHandler[domain.QryBeataAlgorithm](qryBeataAlgorithmClient, validate)
	r.Route(QueryBeataAlgorithmRoute, func(r chi.Router) {
		r.Get("/", qryBeataAlgorithmHandler.GetQuery)
	})

	qryConsentAutopsyClient := db.NewQueryClient[domain.QryConsentAutopsy](msClient)
	qryConsentAutopsyHandler := NewQueryHandler[domain.QryConsentAutopsy](qryConsentAutopsyClient, validate)
	r.Route(QueryConsentAutopsy, func(r chi.Router) {
		r.Get("/", qryConsentAutopsyHandler.GetQuery)
	})

	qrySubjectLabLPClient := db.NewQueryClient[domain.QrySubjectLabLP](msClient)
	qrySubjectLabLPHandler := NewQueryHandler[domain.QrySubjectLabLP](qrySubjectLabLPClient, validate)
	r.Route(QuerySubjectLabLPRoute, func(r chi.Router) {
		r.Get("/", qrySubjectLabLPHandler.GetQuery)
	})

	qrySubjectLabMri := db.NewQueryClient[domain.QrySubjectLabMri](msClient)
	qrySubjectLabMriHandler := NewQueryHandler[domain.QrySubjectLabMri](qrySubjectLabMri, validate)
	r.Route(QuerySubjectLabMri, func(r chi.Router) {
		r.Get("/", qrySubjectLabMriHandler.GetQuery)
	})

	qrySubjectLabPetClient := db.NewQueryClient[domain.QrySubjectLabPet](msClient)
	qrySubjectLabPetHandler := NewQueryHandler[domain.QrySubjectLabPet](qrySubjectLabPetClient, validate)
	r.Route(QuerySubjectLabPet, func(r chi.Router) {
		r.Get("/", qrySubjectLabPetHandler.GetQuery)
	})

	qryMailingListClient := db.NewQueryClient[domain.QryMailingList](msClient)
	qryMailingListHandler := NewQueryHandler[domain.QryMailingList](qryMailingListClient, validate)
	r.Route(QueryMailingList, func(r chi.Router) {
		r.With(setQueryType("mailingList")).Get("/", qryMailingListHandler.GetQuery)
	})

	qryMailingListHispanicClient := db.NewQueryClient[domain.QryMailingList](msClient)
	qryMailingListHispanicHandler := NewQueryHandler[domain.QryMailingList](qryMailingListHispanicClient, validate)
	r.Route(QueryMailingListHispanic, func(r chi.Router) {
		r.With(setQueryType("mailingListHispanic")).Get("/", qryMailingListHispanicHandler.GetQuery)
	})

	qryNeuroNotEnteredSDSCClient := db.NewQueryClient[domain.QryNeuroNotEnteredAtSDSC](msClient)
	qryNeuroNotEnteredSDSCHandler := NewQueryHandler[domain.QryNeuroNotEnteredAtSDSC](qryNeuroNotEnteredSDSCClient, validate)
	r.Route(QueryNeuroNotInSDSCRoute, func(r chi.Router) {
		r.Get("/", qryNeuroNotEnteredSDSCHandler.GetQuery)
	})

	qryOldPendingProtocolsClient := db.NewQueryClient[domain.QryOldPendingProtocols](msClient)
	qryOldPendingProtocolsHandler := NewQueryHandler[domain.QryOldPendingProtocols](qryOldPendingProtocolsClient, validate)
	r.Route(QueryOldPendingProtocols, func(r chi.Router) {
		r.Get("/{id}", qryOldPendingProtocolsHandler.GetQueryById)
		r.Get("/", qryOldPendingProtocolsHandler.GetQuery)
	})

	qryEmailingListActiveClient := db.NewQueryClient[domain.QryEmailingList](msClient)
	qryEmailingListActiveHandler := NewQueryHandler[domain.QryEmailingList](qryEmailingListActiveClient, validate)
	r.Route(QueryEmailingListActive, func(r chi.Router) {
		r.With(setQueryType("emailingListActive")).Get("/", qryEmailingListActiveHandler.GetQuery)
	})

	qryEmailingListClient := db.NewQueryClient[domain.QryEmailingList](msClient)
	qryEmailingListHandler := NewQueryHandler[domain.QryEmailingList](qryEmailingListClient, validate)
	r.Route(QueryEmailingList, func(r chi.Router) {
		r.With(setQueryType("emailingList")).Get("/", qryEmailingListHandler.GetQuery)
	})

	QueryEmailingListEBlastsOKClient := db.NewQueryClient[domain.QryEmailingList](msClient)
	QueryEmailingListEBlastsOKHandler := NewQueryHandler[domain.QryEmailingList](QueryEmailingListEBlastsOKClient, validate)
	r.Route(QueryEmailingListEBlastsOK, func(r chi.Router) {
		r.With(setQueryType("emailingListEBlastsOK")).Get("/", QueryEmailingListEBlastsOKHandler.GetQuery)
	})

	QueryEmailingListEBlastsOKNoLongClient := db.NewQueryClient[domain.QryEmailingList](msClient)
	QueryEmailingListEBlastsOKNoLongHandler := NewQueryHandler[domain.QryEmailingList](QueryEmailingListEBlastsOKNoLongClient, validate)
	r.Route(QueryEmailingListEBlastsOKNoLong, func(r chi.Router) {
		r.With(setQueryType("emailingListEBlastsOKNoLong")).Get("/", QueryEmailingListEBlastsOKNoLongHandler.GetQuery)
	})

	QueryEmailingStaffClient := db.NewQueryClient[domain.QryEmailingStaff](msClient)
	QueryEmailingStaffHandler := NewQueryHandler[domain.QryEmailingStaff](QueryEmailingStaffClient, validate)
	r.Route(QueryEmailingStaff, func(r chi.Router) {
		r.Get("/", QueryEmailingStaffHandler.GetQuery)
	})

	QuerySubjectsContactsListClient := db.NewQueryClient[domain.QrySubjectsContactsList](msClient)
	QuerySubjectsContactsListHandler := NewQueryHandler[domain.QrySubjectsContactsList](QuerySubjectsContactsListClient, validate)
	r.Route(QuerySubjectContactsList, func(r chi.Router) {
		r.Get("/", QuerySubjectsContactsListHandler.GetQuery)
	})

	// Route for endpoint: /communications_log
	r.Route(CommunicationsLogRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", communicationsLogHandler.GetCommunicationsLog)

		r.Get("/{subject_id}", communicationsLogHandler.GetCommunicationsLog)

		r.Patch("/{id}", communicationsLogHandler.PatchCommunicationsLog)

		r.Post("/", communicationsLogHandler.PostCommunicationsLog)

		r.Delete("/{id}", communicationsLogHandler.DeleteCommunicationsLog)
	})

	// Route for endpoint: /subject_identifier
	r.Route(SubjectIdentifierRoute, func(r chi.Router) {
		r.Options("/", func(w http.ResponseWriter, r *http.Request) {})

		r.Options("/{id}", func(w http.ResponseWriter, r *http.Request) {})

		r.Get("/", subjectIdentifierHandler.GetSubjectIdentifier)

		r.Get("/{subject_id}", subjectIdentifierHandler.GetSubjectIdentifier)

		r.Patch("/{subject_id}", subjectIdentifierHandler.PatchSubjectIdentifier)
	})

	// Route for endpoint: /aduser
	r.Route(AduserRoute, func(r chi.Router) {
		r.Get("/", aduserHandler.GetAduser)
	})

	return r
}
