package domain

import (
	"github.com/go-chi/render"
)

type SubjectIdentifier struct {
	ID                    int64     `json:"id" validate:"isdefault"`
	AdrcLongId            NullInt64 `json:"adrc_long_id"`
	NonHispanicAdrcLongId int64     `json:"non_hispanic_adrc_long_id" validate:"isdefault"`
	HispanicAdrcLongId    int64     `json:"hispanic_adrc_long_id" validate:"isdefault"`
	YoungOnsetAdrcLongId  int64     `json:"young_onset_adrc_long_id" validate:"isdefault"`
	DownSyndomeAdrcLongId int64     `json:"down_syndrome_adrc_long_id" validate:"isdefault"`
	AutopsyOnlyAdrcLongId int64     `json:"autopsy_only_adrc_long_id" validate:"isdefault"`
	IsEnrolled            Bool      `json:"is_enrolled" validate:"omitempty"`
}

type SubjectIdentifierAccessor interface {
	ReadBySubjectID(subjId int64) ([]SubjectIdentifier, error)
	Update(subjId int64, seq string) (SubjectIdentifier, error)
}

func GetSubjectIdentifierRenderer(subjectIdentifier []SubjectIdentifier) render.Renderer {
	return &getRenderer[SubjectIdentifier]{
		Data:           subjectIdentifier,
		HTTPStatusCode: 200,
	}
}

func PatchSubjectIdentifierRenderer(subjectIdentifier SubjectIdentifier) render.Renderer {
	return &patchRenderer[SubjectIdentifier]{
		Data:           subjectIdentifier,
		HTTPStatusCode: 200,
	}
}
