package domain

import (
	"time"

	"github.com/go-chi/render"
)

type ContactsLog struct {
	ID         int64      `tbl:"tbl_contacts" json:"id" validate:"isdefault"`
	CreateDate time.Time  `tbl:"tbl_contacts" json:"create_date" validate:"omitempty"`
	CreateBy   string     `tbl:"tbl_contacts" json:"create_by" validate:"omitempty"`
	SubjectID  int64      `tbl:"tbl_contacts" json:"subject_id" validate:"required"`
	Username   NullString `tbl:"tbl_contacts" json:"username"`
	Date       NullDate   `tbl:"tbl_contacts" json:"date"`
	Reason     NullString `tbl:"tbl_contacts" json:"reason"`
	Result     NullString `tbl:"tbl_contacts" json:"result"`
}

type ContactsLogAccessor interface {
	ReadBySubjectID(subjId int64) ([]ContactsLog, error)
	Update(id int64, contactsLog ContactsLog, fields []string) (ContactsLog, error)
	Create(contactsLog ContactsLog) (ContactsLog, error)
	DeleteByID(id int64) error
}

func GetContactsLogRenderer(contactsLog []ContactsLog) render.Renderer {
	return &getRenderer[ContactsLog]{
		Data:           contactsLog,
		HTTPStatusCode: 200,
	}
}

func PostContactsLogRenderer(contactsLog ContactsLog) render.Renderer {
	return &patchRenderer[ContactsLog]{
		Data:           contactsLog,
		HTTPStatusCode: 201,
	}
}

func DeleteContactsLogRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}

func PatchContactsLogRenderer(contactsLog ContactsLog) render.Renderer {
	return &patchRenderer[ContactsLog]{
		Data:           contactsLog,
		HTTPStatusCode: 200,
	}
}
