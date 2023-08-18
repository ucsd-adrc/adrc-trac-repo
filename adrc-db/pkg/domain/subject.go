package domain

import "time"

type Subject struct {
	ID         int64     `json:"id"`
	CreateDate time.Time `json:"create_date"`
	CreateBy   string    `json:"create_by"`
	RegtryId   int64     `json:"regtry_id"`
	FirstName  string    `json:"first_name"`
	MiddleName string    `json:"middle_name"`
	LastName   string    `json:"last_name"`
	Initial    string    `json:"initial"`
}

type SubjectAccessor interface {
	GetByID(id int64) (Subject, error)
	GetAll() ([]Subject, error)
	Create(subject Subject) (int64, error)
	Delete(id int64) error
}
