package api

import (
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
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
