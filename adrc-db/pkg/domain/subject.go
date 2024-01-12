package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Subject struct {
	ID         int64     `json:"id" validate:"isdefault"`
	CreateDate time.Time `json:"create_date" validate:"omitempty"`
	CreateBy   string    `json:"create_by" validate:"required"`
	RegtryId   int64     `json:"regtry_id" validate:"omitempty"`
	FirstName  string    `json:"first_name" validate:"required"`
	MiddleName string    `json:"middle_name"`
	LastName   string    `json:"last_name" validate:"required"`
	Initials   string    `json:"initials" validate:"isdefault"`
	// ReferringPhysicianName string    `json:"recruitment_referring_physician_name"`
	// HispanicStatus         string    `json:"demographic_hispanic"`
	// PrimaryLanguage        string    `json:"demographic_primary_language"`
	// LastDiagnosis          string    `json:"last_dx"`
	// ContactDiagnosis       string    `json:"contact_dx"`
}

type SubjectAccessor interface {
	ReadByID(id int64) (Subject, error)
	ReadAll() ([]Subject, error)
	ReadRange(int64, int64) ([]Subject, int64, error)
	Create(subject Subject) (int64, error)
	Update(id int64, subject Subject, fields []string) (Subject, error)
	DeleteByID(id int64) error
	DeleteAll() error
}

func GetSubjectRenderer(subjects []Subject) render.Renderer {
	return &getRenderer[Subject]{
		Data:           subjects,
		HTTPStatusCode: 200,
	}
}

func GetSubjectRangeRenderer(subjects []Subject, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[Subject]{
		Data:           subjects,
		Offset:         offset,
		Total:          total,
		HTTPStatusCode: 200,
	}
}

func PostSubjectRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func PatchSubjectRenderer(subject Subject) render.Renderer {
	return &patchRenderer[Subject]{
		HTTPStatusCode: 200,
		Data:           subject,
	}
}

func DeleteSubjectRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
