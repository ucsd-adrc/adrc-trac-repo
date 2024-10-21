package domain

import "github.com/jmoiron/sqlx"

type DBAccessor interface {
	Ping() error
	Close()
	DB() *sqlx.DB
	DeleteByID(id int64, tablename string) error
	DeleteAll(tablename string) error
	UpdateSession(string) (*sqlx.DB, error)
}
