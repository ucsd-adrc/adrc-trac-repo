package domain

import (
	"time"

	"github.com/go-chi/render"
)

type ScoreBbl struct {
	ID                        int64      `json:"id" validate:"isdefault"`
	CreateDate                time.Time  `json:"create_date" validate:"omitempty"`
	CreateBy                  NullString `json:"create_by" validate:"omitempty"`
	Subject_id                int64      `tbl:"tbl_visits" json:"subject_id" validate:"required"`
	Yr_in_study               NullInt64  `tbl:"tbl_visits" json:"yr_in_study"`
	Mmse_date                 NullDate   `tbl:"tbl_visits" json:"mmse_date"`
	Mmse                      NullInt64  `tbl:"tbl_visits" json:"mmse"`
	Moca_date                 NullDate   `tbl:"tbl_visits" json:"moca_date"`
	Moca                      NullInt64  `tbl:"tbl_visits" json:"moca"`
	Drs_date                  NullDate   `tbl:"tbl_visits" json:"drs_date"`
	Drs                       NullInt64  `tbl:"tbl_visits" json:"drs"`
	Dx_date                   NullDate   `tbl:"tbl_visits" json:"dx_date"`
	Dx                        NullString `tbl:"tbl_visits" json:"dx"`
	Cdr_date                  NullDate   `tbl:"tbl_visits" json:"cdr_date"`
	Cdr_glob                  NullInt64  `tbl:"tbl_visits" json:"cdr_glob"`
	Neuro_date                NullDate   `tbl:"tbl_visits" json:"neuro_date"`
	Neuro_dx                  NullString `tbl:"tbl_visits" json:"neuro_dx"`
	Visit_date                NullString `tbl:"tbl_visits" json:"visit_date"`
	Lm_date                   NullDate   `tbl:"tbl_visits" json:"lm_date"`
	Lm_immediate_recall       NullInt64  `tbl:"tbl_visits" json:"lm_immediate_recall"`
	Lm_delayed_recall         NullInt64  `tbl:"tbl_visits" json:"lm_delayed_recall"`
	Cs_date                   NullDate   `tbl:"tbl_visits" json:"cs_date"`
	Cs_immediate_recall       NullInt64  `tbl:"tbl_visits" json:"cs_immediate_recall"`
	Cs_delayed_recall         NullInt64  `tbl:"tbl_visits" json:"cs_delayed_recall"`
	Source_protocol           NullInt64  `tbl:"tbl_visits" json:"source_protocol"`
	Subjective_complaint_date NullDate   `tbl:"tbl_visits" json:"subjective_complaint_date"`
	Subjective_complaint      NullString `tbl:"tbl_visits" json:"subjective_complaint"`
	Cog_comment               NullString `tbl:"tbl_visits" json:"cog_comment"`
	Moca_mis                  NullInt64  `tbl:"tbl_visits" json:"moca_mis"`
	T_moca                    NullInt64  `tbl:"tbl_visits" json:"t_moca"`
	Neuro_dx_other            NullString `tbl:"tbl_visits" json:"neuro_dx_other"`
	Memory_prob               NullString `tbl:"tbl_visits" json:"contact_memory_prob"`
	Memory_prob_onset_yr      NullDate   `tbl:"tbl_visits" json:"contact_memory_prob_onset_yr"`
}

type ScoreBblAccessor interface {
	ReadBySubjectID(id int64) ([]ScoreBbl, error)
	GetTableCount() (int64, error)
	GetMaxID() (int64, error)
	Create(scoreBbl ScoreBbl) (ScoreBbl, error)
	Update(id int64, scoreBbl ScoreBbl, fields []string) (ScoreBbl, error)
	Delete(id int64) error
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

func PostScoreBblRenderer(scoreBbl ScoreBbl) render.Renderer {
	return &patchRenderer[ScoreBbl]{
		Data:           scoreBbl,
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
