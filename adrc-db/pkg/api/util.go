package api

import (
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/go-chi/render"
)

// Process payloads sent into POST - parsing and validating.
// Parse request body with JSON decoder, dissallowing unknown fields.
// Validate decoded value on validator tags defined in struct T.
// Return renderer with ErrResponse if any issues arise.
func ParsePayloadPOST[T any](r *http.Request, v *T) render.Renderer {
	d := json.NewDecoder(r.Body)
	d.DisallowUnknownFields()

	if parseErr := d.Decode(&v); parseErr != nil {
		return ErrInvalidRequest(fmt.Errorf("%s %s", MalformedPostPayload, parseErr.Error()))
	}

	return nil
}
