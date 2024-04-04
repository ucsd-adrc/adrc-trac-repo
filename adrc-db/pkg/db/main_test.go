package db_test

import (
	"fmt"
	"os"
	"reflect"
	"testing"
	"time"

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

var testDate = time.Date(2023, 5, 17, 0, 0, 0, 0, time.UTC)
var currDate, _ = time.Parse(time.DateOnly, time.Now().UTC().Format(time.DateOnly))

func min[T int64 | uint | int](a, b T) T {
	if a < b {
		return a
	}
	return b
}

func getNextID(dest interface{}, tableName string) error {
	query := `SELECT setval($1, nextval($1), false)`
	sequenceName := fmt.Sprintf(`%s_id_seq`, tableName)
	return testMgr.dbClient.DB().Get(dest, query, sequenceName)
}

func ValidateQueryResponse[T any](got T, exp map[string]interface{}, t *testing.T) {
	responseValue := reflect.ValueOf(got)
	if responseValue.Kind() != reflect.Struct {
		t.Errorf("expected a struct, got %T", got)
		return
	}

	// use a map to track expected fields that got validated
	processedFields := make(map[string]bool)
	for fieldName := range exp {
		processedFields[fieldName] = false
	}

	gotFields := make(map[string]interface{})
	flattenStruct(responseValue, gotFields)
	for fieldName, gotValue := range gotFields {
		expectedValue, ok := exp[fieldName]
		if !ok {
			continue // skip if not included in expected map
		}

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

func flattenStruct(v reflect.Value, flattened map[string]interface{}) {
	t := v.Type()

	for i := 0; i < v.NumField(); i++ {
		fieldValue := v.Field(i)
		fieldType := t.Field(i)

		// flatten by recursively calling on struct fields
		if fieldValue.Kind() == reflect.Struct {
			flattenStruct(fieldValue, flattened)
		}

		// otherwise, retrieve json tag to build the flattened map {json: value}
		jsonTag := fieldType.Tag.Get("json")
		if jsonTag != "" {
			flattened[jsonTag] = fieldValue.Interface()
		}
	}
}

func findInsertTable[T any](obj T) (string, error) {
	objTypes := reflect.TypeOf(obj)
	objVals := reflect.ValueOf(obj)

	for i := 0; i < objTypes.NumField(); i++ {
		field := objTypes.Field(i)
		value := objVals.Field(i)

		if !value.IsZero() {
			return field.Tag.Get("tbl"), nil
		}
	}

	return "", fmt.Errorf("findTbl: no non-null to bind to")
}
