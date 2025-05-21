package domain

import (
	"net/http"

	"github.com/go-chi/render"
)

type ClientAccessor[T any] interface {
	ReadByID(id int64) (T, error)
}

func GetRenderer[T any](data []T) render.Renderer {
	return &getRenderer[T]{
		Data:           data,
		HTTPStatusCode: 200,
	}
}

// HTTP response w/ retrieved data in JSON body for GET requests.
type getRenderer[T any] struct {
	Data           []T `json:"data"`
	HTTPStatusCode int `json:"-"`
}

// HTTP response w/ retrieved data, total for GET requests.
type getRangeRenderer[T any] struct {
	Data           []T   `json:"data"`
	Offset         int64 `json:"offset"`
	Total          int64 `json:"total"`
	HTTPStatusCode int   `json:"-"`
}

// HTTP response w/ generated ID in JSON body for POST requests.
type postRenderer struct {
	ID             int64 `json:"id"`
	HTTPStatusCode int   `json:"-"`
}

// HTTP response w/o JSON body for DELETE requests.
type deleteRenderer struct {
	HTTPStatusCode int `json:"-"`
}

// HTTP resonse w/ updated Data in JSON body for PATCH requests.
type patchRenderer[T any] struct {
	HTTPStatusCode int `json:"-"`
	Data           T   `json:"data"`
}

// HTTP response w/ CSV data for GET requests
type csvRenderer[T any] struct {
	Data           [][]string `json:"-"`
	HTTPStatusCode int        `json:"-"`
}

// Render implements render.Renderer.
func (resp getRenderer[T]) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Render implements render.Renderer.
func (resp getRangeRenderer[T]) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Render implements render.Renderer.
func (resp postRenderer) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Render implements render.Renderer.
func (resp patchRenderer[T]) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Render implements render.Renderer.
func (resp deleteRenderer) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Render implements render.Renderer.
func (resp csvRenderer[T]) Render(w http.ResponseWriter, r *http.Request) error {
	w.Header().Set("Content-Type", "text/csv")

	return nil
}
