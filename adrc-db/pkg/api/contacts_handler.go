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

const ContactsRoute = "/contacts"
const ContactsIdUrlParam = "subject_id"
const ContactsPatchIdUrlParam = "id"

type ContactsHandler struct {
	contactsClient domain.ContactsAccessor
	validate       *validator.Validate
}

// Constructs ContactsHandler, passing in client for db interaction.
func NewContactsHandler(contactsClient domain.ContactsAccessor, v *validator.Validate) *ContactsHandler {
	return &ContactsHandler{
		contactsClient: contactsClient,
		validate:       v,
	}
}

// Handle HTTP GET request for contacts by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *ContactsHandler) GetContacts(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, ContactsIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", ContactsIdUrlParam, idParam)))
		return
	}

	contacts, err := handler.contactsClient.ReadBySubjectID(int64(subjId))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetContactsRenderer([]domain.Contacts{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetContactsRenderer(contacts))
}

// Handle HTTP PATCH request for inserting a single contacts into database.
// Send err response if URL params are invalid.
// Send err response if Payload Parser found any issues with user input.
// Send err response if internal errors arise.
// Send updated data in OK response if contacts was successfully updated.
func (handler *ContactsHandler) PatchContacts(w http.ResponseWriter, r *http.Request) {
	var contacts domain.Contacts

	idParam := chi.URLParam(r, ContactsPatchIdUrlParam)

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", ContactsPatchIdUrlParam, idParam)))
		return
	}

	errRender, fields := ParsePayloadPATCH[domain.Contacts](handler.validate, r, &contacts)
	if errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	resContacts, err := handler.contactsClient.Update(id, contacts, fields)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PatchContactsRenderer(resContacts))
}

// Handle HTTP POST request for inserting a single contacts into database.
// Send err response if Payload Parser found any issues with user input.
// Send generated ID in OK response if contacts was successfully created.
func (handler *ContactsHandler) PostContacts(w http.ResponseWriter, r *http.Request) {
	var contacts domain.Contacts

	if errRender := ParsePayloadPOST[domain.Contacts](handler.validate, r, &contacts); errRender != nil {
		render.Render(w, r, errRender)
		return
	}

	res, err := handler.contactsClient.Create(contacts)
	if err != nil {
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.PostContactsRenderer(res))
}
