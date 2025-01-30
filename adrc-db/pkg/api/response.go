package api

import (
	"net/http"

	"github.com/go-chi/render"
)

const MalformedPayload = "unparseable JSON payload: %s"
const InvalidOffsetParam = "invalid value for 'offset', must be unsigned int but received: %d"
const InvalidLimitParam = "invalid value for 'limit', must be unsigned int but received: %d"

type ErrResponse struct {
	Err            error `json:"-"` // low-level runtime error
	HTTPStatusCode int   `json:"-"` // http repsonse status

	StatusText string `json:"status"`          // user-level status message
	AppCode    int64  `json:"code,omitempty"`  // application-specific error code
	ErrorText  string `json:"error,omitempty"` // application-level error message (for debugging)
}

// Render implements chi.Render.
// Create HTTP response w/ JSON body for Errors
func (e *ErrResponse) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, e.HTTPStatusCode)
	return nil
}

// Create Renderer to render HTTP response for invalid request errors
func ErrInvalidRequest(err error) render.Renderer {
	return &ErrResponse{
		Err:            err,
		HTTPStatusCode: 400,
		StatusText:     "invalid request",
		ErrorText:      err.Error(),
	}
}

// Create Renderer to render HTTP response for internal server errors
func ErrServerError(err error) render.Renderer {
	return &ErrResponse{
		Err:            err,
		HTTPStatusCode: 500,
		StatusText:     "internal server error",
		ErrorText:      err.Error(),
	}
}

// Create Renderer to render HTTP response for forbidden access errors
func ErrForbiddenError(err error) render.Renderer {
	return &ErrResponse{
		Err:            err,
		HTTPStatusCode: 403,
		StatusText:     "insufficient permissions",
		ErrorText:      err.Error(),
	}
}
