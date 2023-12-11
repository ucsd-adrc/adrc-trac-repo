package db_test

import (
	"fmt"
	"os"
	"reflect"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

type TestManager struct {
	dbClient domain.DBAccessor
}

var testMgr TestManager

func Setup() {
	testMgr.dbClient = db.InitializePGSqlClient(true)
}

func TearDown() {
	testMgr.dbClient.Close()
}

func TestMain(m *testing.M) {
	Setup()
	exit := m.Run()
	TearDown()
	os.Exit(exit)
}

func min[T int64 | uint | int](a, b T) T {
	if a < b {
		return a
	}
	return b
}

func getNextID(dest interface{}, tableName string) error {
	query := `
		SELECT last_value + increment_by
		FROM pg_sequences
		WHERE sequencename = $1 AND schemaname = 'test';
	`
	sequenceName := fmt.Sprintf(`%s_id_seq`, tableName)
	return testMgr.dbClient.DB().Get(dest, query, sequenceName)
}

func ValidateQueryResponse[T any](got T, exp map[string]interface{}, t *testing.T) {
	gotValues := reflect.ValueOf(got)
	if gotValues.Kind() != reflect.Struct {
		t.Errorf("expected a struct, got %T", got)
		return
	}

	// use a map to track expected fields that got validated
	processedFields := make(map[string]bool)
	for fieldName := range exp {
		processedFields[fieldName] = false
	}

	gotTypes := gotValues.Type()
	for i := 0; i < gotValues.NumField(); i++ {
		field := gotTypes.Field(i)
		fieldName := field.Tag.Get("json")
		if fieldName == "" {
			continue // skip if no json tag
		}

		expectedValue, ok := exp[fieldName]
		if !ok {
			continue // skip if not included in expected map
		}

		gotValue := gotValues.Field(i).Interface()
		if !reflect.DeepEqual(gotValue, expectedValue) {
			t.Errorf("field %s: expected %T(%v), got %T(%v)", fieldName, expectedValue, expectedValue, gotValue, gotValue)
		}

		// update map to indiate that the field got validated
		processedFields[fieldName] = true
	}

	// verify all expected fields were processed
	for fieldName, wasProcessed := range processedFields {
		if !wasProcessed {
			t.Errorf("missing expected field: %s", fieldName)
		}
	}
}
