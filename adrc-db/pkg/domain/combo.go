package domain

import (
	"github.com/go-chi/render"
)

type ComboTbl struct {
	ID   int64  `json:"id" validate:"isdefault"`
	Enum string `json:"enum"`
}

type ComboTblStaffLocation struct {
	ID          int64  `json:"id" validate:"isdefault"`
	Suite       string `json:"suite"`
	Room        string `json:"room"`
	Description string `json:"description"`
	Sort_order  int64  `json:"sort_order"`
}

type ComboTblUSPSStateAbbrev struct {
	ID     int64  `json:"id" validate:"isdefault"`
	State  string `json:"state"`
	Abbrev string `json:"abbrev"`
}

type ComboTblAccessor interface {
	ReadAll(tblname string) ([]ComboTbl, error)
	ReadStaffLocation(tblname string) ([]ComboTblStaffLocation, error)
	ReadUSPSStateAbbrev(tblname string) ([]ComboTblUSPSStateAbbrev, error)

	GetTableCount(tblname string) (int64, error)
}

func GetComboTblRenderer(combotbl []ComboTbl) render.Renderer {
	return &getRenderer[ComboTbl]{
		Data:           combotbl,
		HTTPStatusCode: 200,
	}
}

func GetComboTblStaffLocationRenderer(combotbl []ComboTblStaffLocation) render.Renderer {
	return &getRenderer[ComboTblStaffLocation]{
		Data:           combotbl,
		HTTPStatusCode: 200,
	}
}

func GetComboTblUSPSStateAbbrevRenderer(combotbl []ComboTblUSPSStateAbbrev) render.Renderer {
	return &getRenderer[ComboTblUSPSStateAbbrev]{
		Data:           combotbl,
		HTTPStatusCode: 200,
	}
}

func PostComboTblRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteComboTblRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
