package env

import (
	"fmt"
	"log"
	"os"
	"strconv"
)

// Generate DSN using a combination of parameters and ENV vars
func GenDSN(isTest bool, user string, password string) string {
	env_port := os.Getenv("POSTGRES_PORT")
	port, err := strconv.Atoi(env_port)
	if err != nil {
		log.Fatal("GenDSN - Invalid POSTGRES_PORT read from ENV, expected a number value but received:", env_port)
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("POSTGRES_HOST"), port)

	db := os.Getenv("POSTGRES_DB")
	schema := os.Getenv("POSTGRES_SCHEMA")
	if isTest {
		schema = os.Getenv("POSTGRES_TEST_SCHEMA")
		addr = fmt.Sprintf("%s:%d", os.Getenv("POSTGRES_TEST_HOST"), port)
	}

	return fmt.Sprintf("postgres://%s:%s@%s/%s?search_path=%s", user, password, addr, db, schema)
}
