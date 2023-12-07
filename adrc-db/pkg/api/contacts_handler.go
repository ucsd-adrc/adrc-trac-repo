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
const contactsIdUrlParam = "subject_id"

type ContactsHandler struct {
	contactsClient domain.ContactsAccessor
	validate    *validator.Validate
}

// Constructs ContactsHandler, passing in client for db interaction.
func NewContactsHandler(contactsClient domain.ContactsAccessor, v *validator.Validate) *ContactsHandler {
	return &ContactsHandler{
		contactsClient: contactsClient,
		validate:    v,
	}
}

// Handle HTTP GET request for contacts by subjectID.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *ContactsHandler) GetContacts(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, contactsIdUrlParam)

	subjId, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", contactsIdUrlParam, idParam)))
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
