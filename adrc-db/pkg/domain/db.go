package domain

import (
	"context"

	"github.com/jmoiron/sqlx"
)

type DBAccessor interface {
	Ping() error
	Close()
	DB() *sqlx.DB
	Health() map[string]string
	DeleteByID(id int64, tablename string) error
	DeleteAll(tablename string) error
	UpdateSession(string, bool) (*sqlx.DB, error)
	NewCopyWithContext(context.Context) DBAccessor
	GetDefaultUser() string
}
