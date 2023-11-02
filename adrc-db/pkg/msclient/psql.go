package msclient

import (
	"fmt"
	_ "github.com/jackc/pgx/v5/stdlib"
	"github.com/jmoiron/sqlx"
	"github.com/jmoiron/sqlx/reflectx"
	"time"
)

type psqlClient struct {
	db *sqlx.DB
}

func NewPgDBClient(dsn string) (*psqlClient, error) {
	conn, err := sqlx.Open("pgx", dsn)

	if err != nil {
		return nil, err
	}
	conn.SetConnMaxLifetime(time.Minute * 5)
	conn.SetMaxIdleConns(15)
	conn.SetMaxOpenConns(15)
	conn.Mapper = reflectx.NewMapper("json")

	return &psqlClient{
		db: conn,
	}, nil
}

func (msc *psqlClient) Ping() error {
	return msc.db.Ping()
}

// Close database connection.
func (msc *psqlClient) Close() {
	msc.db.Close()
}

// Return pointer to underlying DB instance.
func (msc *psqlClient) DB() *sqlx.DB {
	return msc.db
}

// Delete entry from table via ID.
// Return error if deletion is unsuccessful.
func (msc *psqlClient) DeleteByID(id int64, tableName string) error {
	query := fmt.Sprintf("DELETE FROM %s WHERE ID = ?", tableName)
	tx := msc.db.MustBegin()

	_, err := tx.Exec(query, id)
	if err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return fmt.Errorf("DELETE critical error on %s! Unable to rolback, error: %s", tableName, rollbackErr)
		}

		return fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", tableName, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return fmt.Errorf("failed to DELETE entry %d from table %s, err: %s", id, tableName, commitErr)
	}

	return nil
}

// Delete all entries from table
// Return error if truncate is unsuccessful
func (psc *psqlClient) DeleteAll(tableName string) error {
	query := fmt.Sprintf("DELETE FROM %s", tableName)
	tx := psc.db.MustBegin()

	_, err := tx.Exec(query)
	if err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return fmt.Errorf("DELETE criticial error on %s! Unable to rollback, error: %s", tableName, rollbackErr)
		}

		return fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", tableName, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return fmt.Errorf("failed to DELETE FROM %s, error: %s", tableName, err)
	}

	sequenceName := fmt.Sprintf("%s_id_seq", tableName)
	query = fmt.Sprintf("ALTER SEQUENCE %s RESTART WITH 1", sequenceName)
	_, err = psc.db.Exec(query)
	if err != nil {
		return fmt.Errorf("failed to reset Sequenece %s, error: %s", tableName, err)
	}

	return nil
}
