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

const ParticipantRoute = "/participant"
const participantIdUrlParam = "id"

type ParticipantHandler struct {
	participantClient domain.ParticipantAccessor
	validate          *validator.Validate
}

// Constructs ParticipantHandler, passing in client for db interaction.
func NewParticipantHandler(participantClient domain.ParticipantAccessor, v *validator.Validate) *ParticipantHandler {
	return &ParticipantHandler{
		participantClient: participantClient,
		validate:          v,
	}
}

func (a *ParticipantHandler) GetParticipant(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, participantIdUrlParam)

	participantID, err := strconv.Atoi(idParam)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", participantIdUrlParam, idParam)))
		return
	}

	participant, err := a.participantClient.ReadByID(int64(participantID))
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetParticipantRenderer([]domain.Participant{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetParticipantRenderer([]domain.Participant{participant}))
}
