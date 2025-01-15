package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Protocol struct {
	ID                    int        `json:"id" validate:"isdefault"`
	CreateDate            time.Time  `json:"create_date" validate:"omitempty"`
	CreateBy              NullString `json:"create_by" validate:"omitempty"`
	PrimaryContact        NullString `json:"primary_contact_staff" validate:"omitempty"`
	PrimaryInvestigator   NullString `json:"primary_investigator" validate:"omitempty"`
	SecondaryInvestigator NullString `json:"secondary_investigator" validate:"omitempty"`
	PrimaryContactID         NullInt64  `json:"primary_contact_staff_id" validate:"omitempty"`
	PrimaryInvestigatorID   NullInt64 `json:"primary_investigator_id" validate:"omitempty"`
	SecondaryInvestigatorID NullInt64 `json:"secondary_investigator_id" validate:"omitempty"`
	StatusCombo           NullString `json:"status_combo" validate:"omitempty"`
	Title                 NullString `json:"title"`
	Abbreviation          NullString `json:"abbreviation"`
}

type ProtocolAccessor interface {
	Create(Protocol) (int, error)
	ReadByID(id int) (Protocol, error)
	ReadRange(int, int) ([]Protocol, int, error)
	ReadAll() ([]Protocol, error)
	Update(int, Protocol, []string) (Protocol, error)
	DeleteByID(id int) error
}

func GetProtocolRenderer(protocol []Protocol) render.Renderer {
	return &getRenderer[Protocol]{
		Data:           protocol,
		HTTPStatusCode: 200,
	}
}

func GetProtocolRangeRenderer(protocols []Protocol, total int, offset int) render.Renderer {
	return &getRangeRenderer[Protocol]{
		Data:           protocols,
		Offset:         int64(offset),
		Total:          int64(total),
		HTTPStatusCode: 200,
	}
}

func PostProtocolRenderer(id int) render.Renderer {
	return &postRenderer{
		ID:             int64(id),
		HTTPStatusCode: 201,
	}
}

func PatchProtocolRenderer(protocol Protocol) render.Renderer {
	return &patchRenderer[Protocol]{
		HTTPStatusCode: 200,
		Data:           protocol,
	}
}

func DeleteProtocolRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
