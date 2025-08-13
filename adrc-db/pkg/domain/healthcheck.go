package domain

import (
	"net/http"

	"github.com/go-chi/render"
)

type HealthResponse struct {
	Data           map[string]string `json:"data"`
	HTTPStatusCode int               `json:"-"`
}

func (resp HealthResponse) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

func GetHealthRenderer(health map[string]string) render.Renderer {
	return &HealthResponse{
		Data:           health,
		HTTPStatusCode: 200,
	}
}
