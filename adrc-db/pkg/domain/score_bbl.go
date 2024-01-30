package domain

import (
	"time"

	"github.com/go-chi/render"
)

type ScoreBbl struct {
	ID                        	int64     	`json:"id" validate:"isdefault"`
	CreateDate                	time.Time 	`json:"create_date" validate:"omitempty"`
	CreateBy                  	string    	`json:"create_by" validate:"required"`
	Subject_id                	int64		`json:"subject_id"`
    Yrinstudy                 	int64		`json:"yrinstudy"`
    Mmse_date                  	time.Time	`json:"mmse_date"`
    Mmse                      	int64		`json:"mmse"`
    Moca_date                 	time.Time	`json:"moca_date"`
    Moca                      	int64		`json:"moca"`
    Drs_date                  	time.Time	`json:"drs_date"`
    Drs                       	int64		`json:"drs"`
    Dx_date                   	time.Time	`json:"dx_date"`
    Dx                      	string		`json:"dx"`
    Cdr_date                    time.Time	`json:"cdr_date"`
    Cdr_glob                    int64		`json:"cdr_glob"`
    Neuro_date                  time.Time	`json:"neuro_date"`
    Neuro_dx                    string		`json:"neuro_dx"`
}

type ScoreBblAccessor interface {
	ReadBySubjectID(id int64) ([]ScoreBbl, error)
	ReadAll() ([]ScoreBbl, error)
	ReadRange(int64, int64) ([]ScoreBbl, int64, error)
	Create(scoreBbl ScoreBbl) (int64, error)
	DeleteAll() error
}

func GetScoreBblRenderer(scoreBbl []ScoreBbl) render.Renderer {
	return &getRenderer[ScoreBbl]{
		Data:           scoreBbl,
		HTTPStatusCode: 200,
	}
}

func GetScoreBblRangeRenderer(scoreBbl []ScoreBbl, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[ScoreBbl]{
		Data:           scoreBbl,
		Offset:         offset,
		Total:          total,
		HTTPStatusCode: 200,
	}
}

func PostScoreBblRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func PatchScoreBblRenderer(scoreBbl ScoreBbl) render.Renderer {
	return &patchRenderer[ScoreBbl]{
		HTTPStatusCode: 200,
		Data:           scoreBbl,
	}
}

func DeleteScoreBblRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
