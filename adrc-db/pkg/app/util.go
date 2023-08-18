// Hosts utility functions
package app

import (
	"fmt"
	"reflect"
	"strings"
)

// Return an INSERT query into tableName with bindVars for each field in data
// useful for NamedQueries
func CreateInsertQuery(tableName string, data any) string {
	structDef := reflect.TypeOf(data)
	fields := make([]string, structDef.NumField())
	bindVars := make([]string, structDef.NumField())

	for index := range fields {
		fields[index] = structDef.Field(index).Name
		bindVars[index] = ":" + structDef.Field(index).Name
	}

	fieldList := strings.Join(fields, ",")
	bindVarList := strings.Join(bindVars, ",")
	return fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s)", tableName, fieldList, bindVarList)
}
