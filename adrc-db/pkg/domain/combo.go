package domain

import (
	"github.com/go-chi/render"
)

type ComboTbl struct {
	ID   int64  `json:"id" validate:"isdefault"`
	Enum string `json:"enum"`
}

type ComboTblAccessor interface {
	ReadAll(tblname string) ([]ComboTbl, error)

	GetTableCount(tblname string) (int64, error)
	//GetMaxID() (int64, error)
}

func GetComboTblRenderer(combotbl []ComboTbl) render.Renderer {
	return &getRenderer[ComboTbl]{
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
