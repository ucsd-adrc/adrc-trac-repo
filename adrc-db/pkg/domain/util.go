package domain

import (
	"database/sql"
	"database/sql/driver"
	"encoding/json"
	"fmt"
	"net/http"
	"reflect"
	"time"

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

type Bool struct {
	bool
}

func NewBool(b bool) Bool {
	return Bool{b}
}

func (b Bool) MarshalJSON() ([]byte, error) {
	return json.Marshal(b.bool)
}

func (b *Bool) UnmarshalJSON(data []byte) error {
	// try to parse as bool (1/2 allowed forms); continue if able to parse
	if err := json.Unmarshal(data, &b.bool); err == nil {
		return nil
	}

	// try to parse as int (2/2 allowed forms); err if unable to parse
	var parsedInt int
	if err := json.Unmarshal(data, &parsedInt); err != nil {
		return err
	}

	// try to conv int --> bool
	if parsedInt == 0 {
		b.bool = false
		return nil
	}

	if parsedInt == 1 {
		b.bool = true
		return nil
	}

	// err if unable to conv int --> bool
	return &json.UnmarshalTypeError{
		Value: string(data[:]),
		Type:  reflect.TypeOf(b.bool),
	}
}

// Scan implements the Scanner interface
// Define how sql driver should handle reading from database for the custom struct
func (b *Bool) Scan(data interface{}) error {
	if data == nil {
		b.bool = false
		return nil
	}

	switch dType := data.(type) {
	case []byte:
		if len(dType) > 0 {
			b.bool = (dType[0] == 1)
			return nil
		}
	case int:
		if dType == 0 {
			b.bool = false
			return nil
		}
		if dType == 1 {
			b.bool = true
			return nil
		}

		return fmt.Errorf("type: non-{0,1} int value cannot convert to bool")
	case bool:
		b.bool = dType
		return nil
	case *any:
		return fmt.Errorf("type: %v cannot convert to bool", dType)
	}

	return nil
}

// Value implements the driver Valuer interface
// Define how sql driver should handle writing to database for the custom struct
func (b Bool) Value() (driver.Value, error) {
	if b.bool {
		return true, nil
	} else {
		return false, nil
	}
}

type NullDate struct {
	sql.NullTime
}

func (nt NullDate) MarshalJSON() ([]byte, error) {
	if nt.Valid {
		return json.Marshal(nt.Time.Format(time.DateOnly))
	}
	return json.Marshal("")
}

func (nt *NullDate) UnmarshalJSON(data []byte) error {
	var str string
	if err := json.Unmarshal(data, &str); err != nil {
		return err
	}

	if str == "" {
		nt.Valid = false
		nt.Time = time.Time{}
	} else {
		parsedTime, err := time.Parse(time.DateOnly, str)
		if err != nil {
			return err
		}

		nt.Valid = true
		nt.Time = parsedTime
	}

	return nil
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
