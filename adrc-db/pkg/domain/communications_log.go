package domain

import (
	"time"

	"github.com/go-chi/render"
)

type CommunicationsLog struct {
	ID              int64        `tbl:"tbl_communications_log" json:"id" validate:"isdefault"`
	CreateDate      time.Time    `tbl:"tbl_communications_log" json:"create_date" validate:"omitempty"`
	CreateBy        string       `tbl:"tbl_communications_log" json:"create_by" validate:"omitempty"`
	ProtocolID      int64        `tbl:"tbl_communications_log" json:"protocol_id"`
	SubjectID       int64        `tbl:"tbl_communications_log" json:"subject_id" validate:"required"`
	ContactDateTime NullDateTime `tbl:"tbl_communications_log" json:"contact_date_and_time"`
	DocumentedBy    NullString   `tbl:"tbl_communications_log" json:"documented_by"`
	ContactBy       NullString   `tbl:"tbl_communications_log" json:"contacted_by"`
	MethodOfContact NullString   `tbl:"tbl_communications_log" json:"method_of_contact"`
	ContactType     NullString   `tbl:"tbl_communications_log" json:"contact_type"`
	SpokeTo         NullString   `tbl:"tbl_communications_log" json:"spoke_to"`
	Regarding       NullString   `tbl:"tbl_communications_log" json:"regarding"`
	Outcome         NullString   `tbl:"tbl_communications_log" json:"outcome"`
	Comments        NullString   `tbl:"tbl_communications_log" json:"comments"`
	ProtocolStatus  NullString   `tbl:"tbl_communications_log" json:"protocol_status"`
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
