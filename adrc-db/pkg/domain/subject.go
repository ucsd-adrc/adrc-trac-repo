package domain

import "time"

type Subject struct {
	ID         int64     `json:"id" validate:"isdefault"`
	CreateDate time.Time `json:"create_date" validate:"required"`
	CreateBy   string    `json:"create_by" validate:"required"`
	RegtryId   int64     `json:"regtry_id"`
	FirstName  string    `json:"first_name" validate:"required"`
	MiddleName string    `json:"middle_name"`
	LastName   string    `json:"last_name" validate:"required"`
	Initial    string    `json:"initial" validate:"isdefault"`
}

type SubjectAccessor interface {
	GetByID(id int64) (Subject, error)
	GetAll() ([]Subject, error)
	Create(subject Subject) (int64, error)
	Delete(id int64) error
	DeleteAll() error
}
