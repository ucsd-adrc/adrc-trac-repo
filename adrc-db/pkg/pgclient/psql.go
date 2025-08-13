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
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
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

// Health check
func (pgc *psqlClient) Health() map[string]string {
	stats := make(map[string]string)

	// DB Ping Test
	if err := pgc.Ping(); err != nil {
		stats["status"] = "unhealthy"
		stats["error"] = err.Error()
		logger.DBLogger.Error("Error on Health check", "error", err.Error(), "service", "psqlClient", "function", "Health")
		return stats
	}

	stats["status"] = "healthy"
	stats["message"] = "Database connection is healthy"

	// Aggregate conn stats across dbConnMap if DB is up
	var (
		totalClosed int
		totalOpen   int
		totalIdle   int
		totalInUse  int

		totalWaitCount    int64
		totalWaitDuration time.Duration

		totalMaxIdleClosed     int64
		totalMaxIdleTimeClosed int64
		totalLifetimeClosed    int64
	)

	totalPools := len(pgc.dbConnMap)
	for _, conn := range pgc.dbConnMap {
		if conn == nil {
			totalClosed++
			continue
		}

		dbStats := conn.Stats()

		// for Conn type Totals
		totalOpen += dbStats.OpenConnections
		totalIdle += dbStats.Idle
		totalInUse += dbStats.InUse

		// for Wait Averages (# conn that waited + duration of wait)
		totalWaitCount += dbStats.WaitCount
		totalWaitDuration += dbStats.WaitDuration

		// for Conn close averages (# conns closed due to configured limits)
		totalMaxIdleClosed += dbStats.MaxIdleClosed
		totalMaxIdleTimeClosed += dbStats.MaxIdleTimeClosed
		totalLifetimeClosed += dbStats.MaxLifetimeClosed
	}

	stats["total_conn_pools"] = fmt.Sprintf("%d", totalPools)

	stats["total_open_conn"] = fmt.Sprintf("%d", totalOpen)
	stats["total_in_use_conn"] = fmt.Sprintf("%d", totalInUse)
	stats["total_idle_conn"] = fmt.Sprintf("%d", totalIdle)
	stats["total_closed_conn"] = fmt.Sprintf("%d", totalClosed)

	avg_wait_count := float64(totalWaitCount) / float64(totalPools)
	avg_wait_duration := totalWaitDuration.Seconds() / float64(totalPools)

	stats["avg_wait_count"] = fmt.Sprintf("%.2f", avg_wait_count)
	stats["avg_wait_duration"] = fmt.Sprintf("%.2f", avg_wait_duration)

	avg_max_idle_closed := float64(totalMaxIdleClosed) / float64(totalPools)
	avg_max_idle_time_closed := float64(totalMaxIdleTimeClosed) / float64(totalPools)
	avg_lifetime_closed := float64(totalLifetimeClosed) / float64(totalPools)

	stats["avg_max_idle_closed"] = fmt.Sprintf("%.2f", avg_max_idle_closed)
	stats["avg_max_idle_time_closed"] = fmt.Sprintf("%.2f", avg_max_idle_time_closed)
	stats["avg_lifetime_closed"] = fmt.Sprintf("%.2f", avg_lifetime_closed)

	// Update message based off several health checks

	// TODO: read in config from ENV to calculate thresholds
	// currently setting threshold at 100 out of the hardcoded 150 max conns
	if totalOpen > 100 {
		stats["flag_heavy_load"] = "total open connections is approaching configured limit"
	}

	// TODO: evaluate a better threshold based off expected values
	if totalWaitCount > 1000 {
		stats["flag_high_wait_events"] = "The database is experiencing high number of wait events, potentially indicating bottlenecks in certain processes"
	}

	// TODO: implement health check on wait duration
	// Currently not sure
	// if avg_wait_duration > /*threshold*/ {
	// 	stats["flag_high_wait_duration"] = "<message>"
	// }

	if totalMaxIdleClosed > int64(totalOpen/2) {
		stats["flag_high_max_idle_closed"] = `Over 50% of connections are being closed due to max idle time, indicating potential inefficiencies in connection management`
	}
	if totalMaxIdleTimeClosed > int64(totalOpen)/2 {
		stats["flag_high_max_idle_time_closed"] = `Over 50% of connections are being closed due to max idle time, indicating potential inefficiencies in connection management`
	}
	if totalLifetimeClosed > int64(totalOpen)/2 {
		stats["flag_high_lifetime_closed"] = `Over 50% of connections are being closed due to max lifetime, indicating potential inefficiencies in connection management`
	}

	return stats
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
