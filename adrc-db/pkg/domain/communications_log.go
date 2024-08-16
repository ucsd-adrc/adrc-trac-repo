package domain

import (
	"time"

	"github.com/go-chi/render"
)

type CommunicationsLog struct {
	ID         int64      `tbl:"tbl_communications_log" json:"id" validate:"isdefault"`
	CreateDate time.Time  `tbl:"tbl_communications_log" json:"create_date" validate:"omitempty"`
	CreateBy   string     `tbl:"tbl_communications_log" json:"create_by" validate:"omitempty"`
	SubjectID  int64      `tbl:"tbl_communications_log" json:"subject_id" validate:"required"`
	Username   NullString `tbl:"tbl_communications_log" json:"username"`
	Date       NullDate   `tbl:"tbl_communications_log" json:"date"`
	Reason     NullString `tbl:"tbl_communications_log" json:"reason"`
	Result     NullString `tbl:"tbl_communications_log" json:"result"`
}

type CommunicationsLogAccessor interface {
	ReadBySubjectID(subjId int64) ([]CommunicationsLog, error)
	Update(id int64, communicationsLog CommunicationsLog, fields []string) (CommunicationsLog, error)
	Create(communicationsLog CommunicationsLog) (CommunicationsLog, error)
	DeleteByID(id int64) error
}

func GetCommunicationsLogRenderer(communicationsLog []CommunicationsLog) render.Renderer {
	return &getRenderer[CommunicationsLog]{
		Data:           communicationsLog,
		HTTPStatusCode: 200,
	}
}

func PostCommunicationsLogRenderer(communicationsLog CommunicationsLog) render.Renderer {
	return &patchRenderer[CommunicationsLog]{
		Data:           communicationsLog,
		HTTPStatusCode: 201,
	}
}

func DeleteCommunicationsLogRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}

func PatchCommunicationsLogRenderer(communicationsLog CommunicationsLog) render.Renderer {
	return &patchRenderer[CommunicationsLog]{
		Data:           communicationsLog,
		HTTPStatusCode: 200,
	}
}
