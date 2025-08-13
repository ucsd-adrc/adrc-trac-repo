package api

import (
	"net/http"

	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const HealthRoute = "/health"

type HealthHandler struct {
	dbClient domain.DBAccessor
	validate *validator.Validate
}

// Constructs HealthHandler, passing in client for db interaction.
func NewHealthHandler(dbClient domain.DBAccessor, v *validator.Validate) *HealthHandler {
	return &HealthHandler{
		dbClient: dbClient,
		validate: v,
	}
}

// Handle HTTP GET request for Health check
func (handler *HealthHandler) GetHealth(w http.ResponseWriter, r *http.Request) {
	health := handler.dbClient.Health()
	render.Render(w, r, domain.GetHealthRenderer(health))
}
