package domain

import (
	"github.com/go-chi/render"
)

type Autopsy struct {
	ID          int64    `json:"id" validate:"isdefault"`
	RegtryId    int64    `json:"regtry_id" validate:"omitempty"`
	FirstName   string   `json:"first_name" validate:"required"`
	MiddleName  string   `json:"middle_name"`
	LastName    string   `json:"last_name" validate:"required"`
	DateOfBirth NullDate `json:"dob" validate:"omitempty"`
	DOD         NullDate `json:"dod"`
	Gender      string   `json:"demographic_gender"`
}

type AutopsyAccessor interface {
	ReadByID(id int64) (Autopsy, error)
	ReadAll() ([]Autopsy, error)
	ReadRange(int64, int64) ([]Autopsy, int64, error)
	Create(autopsy Autopsy) (int64, error)
	Update(id int64, autopsy Autopsy, fields []string) (Autopsy, error)
	DeleteByID(id int64) error
	DeleteAll() error
}

func GetAutopsyRenderer(autopsies []Autopsy) render.Renderer {
	return &getRenderer[Autopsy]{
		Data:           autopsies,
		HTTPStatusCode: 200,
	}
}

func GetAutopsyRangeRenderer(autopsies []Autopsy, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[Autopsy]{
		Data:           autopsies,
		Offset:         offset,
		Total:          total,
		HTTPStatusCode: 200,
	}
}

func PostAutopsyRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func PatchAutopsyRenderer(autopsy Autopsy) render.Renderer {
	return &patchRenderer[Autopsy]{
		HTTPStatusCode: 200,
		Data:           autopsy,
	}
}

func DeleteAutopsyRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
