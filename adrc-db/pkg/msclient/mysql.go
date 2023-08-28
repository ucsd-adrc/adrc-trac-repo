package msclient

import (
	"fmt"
	"time"

	"github.com/go-sql-driver/mysql"
	"github.com/jmoiron/sqlx"
	"github.com/jmoiron/sqlx/reflectx"
)

type mySqlClient struct {
	db *sqlx.DB
}

// Construct a new MySqlClient struct.
// Return error if unable to connect to database.
func New(cfg mysql.Config) (*mySqlClient, error) {
	dsn := cfg.FormatDSN()
	conn, err := sqlx.Open("mysql", dsn)

	if err != nil {
		return nil, err
	}

	conn.SetConnMaxLifetime(time.Minute * 5)
	conn.SetMaxIdleConns(15)
	conn.SetMaxOpenConns(15)
	conn.Mapper = reflectx.NewMapper("json")

	return &mySqlClient{
		db: conn,
	}, nil
}

// Check if database is reachable.
// Return error if not reachable.
func (msc *mySqlClient) Ping() error {
	return msc.db.Ping()
}

// Close database connection.
func (msc *mySqlClient) Close() {
	msc.db.Close()
}

// Return pointer to underlying DB instance.
func (msc *mySqlClient) DB() *sqlx.DB {
	return msc.db
}

// Delete entry from table via ID.
// Return error if deletion is unsuccessful.
func (msc *mySqlClient) DeleteByID(id int64, tableName string) error {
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
func (msc *mySqlClient) DeleteAll(tableName string) error {
	query := fmt.Sprintf("DELETE FROM %s", tableName)
	tx := msc.db.MustBegin()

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

	query = fmt.Sprintf("ALTER TABLE %s AUTO_INCREMENT=1", tableName)
	_, err = msc.db.Exec(query)
	if err != nil {
		return fmt.Errorf("failed to reset AUTO_INCREMENT on %s, error: %s", tableName, err)
	}

	return nil
}
