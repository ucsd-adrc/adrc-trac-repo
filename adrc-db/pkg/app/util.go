// Hosts utility functions.
package app

import (
	"fmt"
	"reflect"
	"strings"
)

// Return an INSERT query into tableName with bindVars for each field in data.
// useful for NamedQueries.
func CreateInsertQuery(tableName string, data any) string {
	structDef := reflect.TypeOf(data)

	var (
		fields   []string
		bindVars []string
	)

	for index := 0; index < structDef.NumField(); index++ {
		tags := structDef.Field(index).Tag
		dbTag := tags.Get("json")
		valTag := tags.Get("validate")
		if valTag == "isdefault" {
			continue
		}
		fields = append(fields, dbTag)
		bindVars = append(bindVars, ":"+dbTag)
	}

	fieldList := strings.Join(fields, ",")
	bindVarList := strings.Join(bindVars, ",")
	return fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s)", tableName, fieldList, bindVarList)
}
