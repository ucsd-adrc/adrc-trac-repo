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

const ContactsLogRoute = "/contacts_log"
const contactsLogUrlParam = "id"
const contactsLogIdUrlParam = "subject_id"

type ContactsLogHandler struct {
	contactsLogClient domain.ContactsLogAccessor
	validate          *validator.Validate
}

// Constructs ContactsLogHandler, passing in client for db interaction.
func NewContactsLogHandler(contactsLogClient domain.ContactsLogAccessor, v *validator.Validate) *ContactsLogHandler {
	return &ContactsLogHandler{
		contactsLogClient: contactsLogClient,
		validate:          v,
	}
}

// Handle HTTP GET request for contactsLog by ID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *ContactsLogHandler) GetContactsLog(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, contactsLogUrlParam)

	id, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", contactsLogUrlParam, idParam)))
		return
	}

	contactsLog, err := handler.contactsLogClient.ReadBySubjectID(int64(id))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetContactsLogRenderer([]domain.ContactsLog{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetContactsLogRenderer(contactsLog))
}

// Handle HTTP PATCH request for inserting a single contactsLog into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if contactsLog was successfully updated.
func (handler *ContactsLogHandler) PatchContactsLog(w http.ResponseWriter, r *http.Request) {
	var contactsLog domain.ContactsLog

	idParam := chi.URLParam(r, contactsLogIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", contactsLogIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.ContactsLog](handler.validate, r, &contactsLog)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resContactsLog, err := handler.contactsLogClient.Update(id, contactsLog, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchContactsLogRenderer(resContactsLog))
}

// Handle HTTP POST request for inserting a single contactsLog into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if contactsLog was successfully created.
func (handler *ContactsLogHandler) PostContactsLog(w http.ResponseWriter, r *http.Request) {
	var contactsLog domain.ContactsLog

	if errRender := ParsePayloadPOST[domain.ContactsLog](handler.validate, r, &contactsLog); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resContactsLog, err := handler.contactsLogClient.Create(contactsLog)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostContactsLogRenderer(resContactsLog))
}

func (handler *ContactsLogHandler) DeleteContactsLog(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, contactsLogIdUrlParam)

	ID, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", contactsLogIdUrlParam, idParam)))
		return
	}

	if err := handler.contactsLogClient.DeleteByID(ID); err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.DeleteContactsLogRenderer())
}
