package domain

import "github.com/jmoiron/sqlx"

type DBService interface {
	Ping() error
	Close()
	DB() *sqlx.DB
	DeleteByID(id int64, tablename string) error
}
