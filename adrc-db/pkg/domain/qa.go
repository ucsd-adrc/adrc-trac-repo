package domain

import "github.com/go-chi/render"

type QrySubjectRequiredLabRecords struct {
	SubjectID   int64      `json:"subject_id" validate:"required"`
	ProtocolID  NullInt64  `json:"protocol_id"`
	StatusCombo NullString `json:"subject_referred_status_combo" validate:"omitempty"`
	RequireMri  Bool       `json:"require_mri"`
	RequireAmy  Bool       `json:"require_pet_amyloid"`
	RequireTau  Bool       `json:"require_pet_tau"`
	RequirePwv  Bool       `json:"require_pwv"`
	RequireLp   Bool       `json:"require_lumbar_puncture"`
}

type QrySubjectReferredLabCounts struct {
	SubjectID   int64      `json:"subject_id" validate:"required"`
	ProtocolID  NullInt64  `json:"protocol_id"`
	StatusCombo NullString `json:"subject_referred_status_combo" validate:"omitempty"`
	MriCount    int64      `json:"require_mri"`
	AmyCount    int64      `json:"require_pet_amyloid"`
	TauCount    int64      `json:"require_pet_tau"`
	PwvCount    int64      `json:"require_pwv"`
	LpCount     int64      `json:"require_lp"`
}

type QueryAccessor[T any] interface {
	ReadByID(*[]T, int64) error
}

func GetQueryRenderer[T any](data []T) render.Renderer {
	return &getRangeRenderer[T]{
		Data:           data,
		HTTPStatusCode: 200,
	}
}
