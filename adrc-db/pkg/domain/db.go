package domain

import (
	"context"

	"github.com/jmoiron/sqlx"
)

type DBAccessor interface {
	Ping() error
	Close()
	DB() *sqlx.DB
	DeleteByID(id int64, tablename string) error
	DeleteAll(tablename string) error
	NewCopyWithContext(context.Context) DBAccessor
}
