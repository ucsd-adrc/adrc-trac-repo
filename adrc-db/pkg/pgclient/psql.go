package pgclient

import (
	"context"
	"fmt"
	"time"

	_ "github.com/jackc/pgx/v5/stdlib"
	"github.com/jmoiron/sqlx"
	"github.com/jmoiron/sqlx/reflectx"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/env"
)

type psqlClient struct {
	dbConnMap   map[string]*sqlx.DB
	db          *sqlx.DB
	defaultUser string
	ctx         context.Context
}

func newDbConn(dsn string) (*sqlx.DB, error) {
	conn, err := sqlx.Open("pgx", dsn)

	if err != nil {
		return nil, err
	}

	// to be grabbed from env later
	maxidletime := time.Duration(20) * time.Second
	maxlifetime := time.Duration(30) * time.Second
	maxidleconn := 2
	maxopenconn := 2

	conn.SetConnMaxIdleTime(maxidletime)
	conn.SetConnMaxLifetime(maxlifetime)
	conn.SetMaxIdleConns(maxidleconn)
	conn.SetMaxOpenConns(maxopenconn)

	conn.Mapper = reflectx.NewMapper("json")

	return conn, err
}

func NewPgDBClient(dsn string, defaultUser string) (*psqlClient, error) {
	conn, err := newDbConn(dsn)

	if err != nil {
		return nil, err
	}

	return &psqlClient{
		dbConnMap: map[string]*sqlx.DB{
			defaultUser: conn,
		},
		defaultUser: defaultUser,
		db:          conn,
	}, nil
}

// Create copy of current psqlClient w/ added context
func (pgc *psqlClient) NewCopyWithContext(ctx context.Context) domain.DBAccessor {
	return &psqlClient{
		dbConnMap:   pgc.dbConnMap,
		db:          pgc.db,
		defaultUser: pgc.defaultUser,
		ctx:         ctx,
	}
}

func (pgc *psqlClient) GetDefaultUser() string {
	return pgc.defaultUser
}

func (pgc *psqlClient) Ping() error {
	return pgc.db.Ping()
}

// Close database connection.
func (pgc *psqlClient) Close() {
	pgc.db.Close()
}

// Return pointer to underlying DB instance.
// Try to use context to use pre-mapped conn for current AdUser if possible
func (pgc *psqlClient) DB() *sqlx.DB {
	if pgc.ctx == nil {
		return pgc.db
	}
	mappedConn, ok := pgc.ctx.Value(domain.DBConnKey).(*sqlx.DB)
	if ok {
		return mappedConn
	}
	return pgc.db
}

func (pgc *psqlClient) ResolvePostgresUserByAduser(username string) (string, error) {
	var postgresuser string
	const postgresuserQueryByAduser = `
	SELECT
		postgres_username
	FROM
		tbl_aduser
	WHERE
		aduser = $1
	;`

	err := pgc.DB().Get(&postgresuser, postgresuserQueryByAduser, username)

	return postgresuser, err
}

// Update dbConnMap
// user parameter passed in will be mapped to either a refreshed conn or a new conn
func (pgc *psqlClient) UpdateSession(user string, is_test bool) (*sqlx.DB, error) {
	// ping to refresh if user is mapped to a conn
	if conn, exists := pgc.dbConnMap[user]; exists {
		return conn, conn.Ping()
	}

	postgresuser, err := pgc.ResolvePostgresUserByAduser(user)
	if err != nil {
		return nil, err
	}

	// else, create a new connection and add it to the dbConnMap
	dsn := env.GenDSN(is_test, postgresuser, "")

	conn, err := newDbConn(dsn)

	if err != nil {
		return conn, err
	}

	pgc.dbConnMap[user] = conn

	return conn, conn.Ping()
}

// Delete entry from table via ID.
// Return error if deletion is unsuccessful.
func (pgc *psqlClient) DeleteByID(id int64, tableName string) error {
	query := fmt.Sprintf("DELETE FROM %s WHERE id = $1", tableName)
	tx := pgc.db.MustBegin()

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
func (pgc *psqlClient) DeleteAll(tableName string) error {
	query := fmt.Sprintf("DELETE FROM %s", tableName)
	tx := pgc.db.MustBegin()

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
	_, err = pgc.db.Exec(query)
	if err != nil {
		return fmt.Errorf("failed to reset Sequenece %s, error: %s", tableName, err)
	}

	return nil
}
