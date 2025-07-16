package domain

import (
	"github.com/go-chi/render"
)

type SubjectIdentifier struct {
	ID                      int64     `json:"id" validate:"isdefault"`
	Adrc_long_id            NullInt64 `json:"adrc_long_id"`
	NonHispanicAdrc_long_id int64     `json:"seq_non_hispanic_adrc_long_id" validate:"isdefault"`
	HispanicAdrc_long_id    int64     `json:"seq_hispanic_adrc_long_id" validate:"isdefault"`
	YoungOnsetAdrc_long_id  int64     `json:"seq_young_onset_adrc_long_id" validate:"isdefault"`
	IsEnrolled              Bool      `json:"is_enrolled" validate:"omitempty"`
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
