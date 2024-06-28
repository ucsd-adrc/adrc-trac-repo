package domain

import (
	"github.com/go-chi/render"
)

type Adrcid struct {
	ID                int64 `json:"id" validate:"isdefault"`
	SubjectID         int64 `json:"subject_id" validate:"required"`
	Adrcid            int64 `json:"adrcid"`
	NonHispanicAdrcid int64 `json:"seq_non_hispanic_adrcid" validate:"isdefault"`
	HispanicAdrcid    int64 `json:"seq_hispanic_adrcid" validate:"isdefault"`
	YoungOnsetAdrcid  int64 `json:"seq_young_onset_adrcid" validate:"isdefault"`
}

type AdrcidAccessor interface {
	ReadBySubjectID(subjId int64) ([]Adrcid, error)
	Update(subjId int64, seq string) (Adrcid, error)
}

func GetAdrcidRenderer(adrcid []Adrcid) render.Renderer {
	return &getRenderer[Adrcid]{
		Data:           adrcid,
		HTTPStatusCode: 200,
	}
}

func PatchAdrcidRenderer(adrcid Adrcid) render.Renderer {
	return &patchRenderer[Adrcid]{
		Data:           adrcid,
		HTTPStatusCode: 200,
	}
}
