// Hosts utility functions.
package db

import (
	"fmt"
	"reflect"
	"strings"
)

// Return an INSERT query into tableName with bindVars for each field in data.
// useful for NamedQueries.
func CreateInsertQuery(tableName string, data any) string {
	structTypes := reflect.TypeOf(data)
	structValues := reflect.ValueOf(data)

	var (
		fields   []string
		bindVars []string
	)

	for index := 0; index < structTypes.NumField(); index++ {
		tags := structTypes.Field(index).Tag
		dbTag := tags.Get("json")
		valTag := tags.Get("validate")
		if valTag == "isdefault" || (valTag == "omitempty" && structValues.Field(index).IsZero()) {
			continue
		}
		fields = append(fields, dbTag)
		bindVars = append(bindVars, ":"+dbTag)
	}

	fieldList := strings.Join(fields, ",")
	bindVarList := strings.Join(bindVars, ",")
	return fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s)", tableName, fieldList, bindVarList)
}
