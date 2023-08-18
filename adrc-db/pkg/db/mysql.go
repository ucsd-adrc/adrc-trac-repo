package db

import (
	"fmt"
	"time"

	"github.com/go-sql-driver/mysql"
	"github.com/jmoiron/sqlx"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

type MySqlClient struct {
	db *sqlx.DB
}

// Construct a new MySqlClient struct
// Return error if unable to connect to database
func NewMySqlClient(cfg mysql.Config) (domain.DBAccessor, error) {
	dsn := cfg.FormatDSN()
	conn, err := sqlx.Open("mysql", dsn)

	if err != nil {
		return nil, err
	}

	conn.SetConnMaxLifetime(time.Minute * 5)
	conn.SetMaxIdleConns(15)
	conn.SetMaxOpenConns(15)

	return &MySqlClient{
		db: conn,
	}, nil
}

// Check if database is reachable
// Return error if not reachable
func (msc *MySqlClient) Ping() error {
	return msc.db.Ping()
}

// Close database connection
func (msc *MySqlClient) Close() {
	msc.db.Close()
}

// Return pointer to underlying DB instance
func (msc *MySqlClient) DB() *sqlx.DB {
	return msc.db
}

// Delete entry from table via ID
// Return error if deletion is unsuccessful
func (msc *MySqlClient) DeleteByID(id int64, tableName string) error {
	query := fmt.Sprintf("DELETE FROM %s WHERE ID = ?", tableName)
	tx := msc.db.MustBegin()

	_, err := tx.Exec(query, id)
	if err != nil {
		return err
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return fmt.Errorf("failed to delete from table by id, err: %s", commitErr)
	}

	return nil
}
