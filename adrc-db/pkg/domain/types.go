package domain

import (
	"database/sql"
	"database/sql/driver"
	"encoding/json"
	"fmt"
	"reflect"
	"strings"
	"time"
)

type Key string

const (
	DBConnKey      Key = "dbConn"
	RouteClientKey Key = "routeClient"
)

type Bool struct {
	bool
}

func NewBool(b bool) Bool {
	return Bool{b}
}

func (b Bool) MarshalJSON() ([]byte, error) {
	return json.Marshal(b.bool)
}

func (b *Bool) UnmarshalJSON(data []byte) error {
	// try to parse as bool (1/2 allowed forms); continue if able to parse
	if err := json.Unmarshal(data, &b.bool); err == nil {
		return nil
	}

	// try to parse as int (2/2 allowed forms); err if unable to parse
	var parsedInt int
	if err := json.Unmarshal(data, &parsedInt); err != nil {
		return err
	}

	// try to conv int --> bool
	if parsedInt == 0 {
		b.bool = false
		return nil
	}

	if parsedInt == 1 {
		b.bool = true
		return nil
	}

	// err if unable to conv int --> bool
	return &json.UnmarshalTypeError{
		Value: string(data[:]),
		Type:  reflect.TypeOf(b.bool),
	}
}

// Scan implements the Scanner interface
// Define how sql driver should handle reading from database for the custom struct
func (b *Bool) Scan(data interface{}) error {
	if data == nil {
		b.bool = false
		return nil
	}

	switch dType := data.(type) {
	case []byte:
		if len(dType) > 0 {
			b.bool = (dType[0] == 1)
			return nil
		}
	case int:
		if dType == 0 {
			b.bool = false
			return nil
		}
		if dType == 1 {
			b.bool = true
			return nil
		}

		return fmt.Errorf("type: non-{0,1} int value cannot convert to bool")
	case bool:
		b.bool = dType
		return nil
	case *any:
		return fmt.Errorf("type: %v cannot convert to bool", dType)
	}

	return nil
}

// Value implements the driver Valuer interface
// Define how sql driver should handle writing to database for the custom struct
func (b Bool) Value() (driver.Value, error) {
	if b.bool {
		return true, nil
	} else {
		return false, nil
	}
}

// Custom NullBool that embeds sql.NullBool to overload JSON (Un)Marshalling
type NullBool struct {
	sql.NullBool
}

func (nb NullBool) MarshalJSON() ([]byte, error) {
	if nb.Valid {
		return json.Marshal(nb.Bool)
	}
	return json.Marshal(nil)
}

func (nb *NullBool) UnmarshalJSON(data []byte) error {
	// detect "null" values immediately
	if string(data) == "null" {
		nb.Valid = false
		nb.Bool = false
		return nil
	}

	// try to parse as bool (1/2 allowed forms); early terminate on success
	if err := json.Unmarshal(data, &nb.Bool); err == nil {
		nb.Valid = true
		return nil
	}

	// try to parse as int (2/2 allowed forms); early err on failure
	var i int
	if err := json.Unmarshal(data, &i); err != nil {
		return err
	}

	// try to conv int --> bool
	if i == 0 {
		nb.Valid = true
		nb.Bool = false
		return nil
	}
	if i == 1 {
		nb.Valid = true
		nb.Bool = true
		return nil
	}

	// err if unable to convert
	return &json.UnmarshalTypeError{
		Value: string(data[:]),
		Type:  reflect.TypeOf(nb.Bool),
	}
}

func NewNullBool(b bool) NullBool {
	return NullBool{sql.NullBool{Bool: b, Valid: true}}
}

// Custom NullDate that embeds sql.NullTime to overload JSON (Un)Marshalling
type NullDate struct {
	sql.NullTime
}

// Derived from RFC3339 - excluding timezone info
const customTimeFormat = "2006-01-02T00:00"

func (nt NullDate) MarshalJSON() ([]byte, error) {
	if nt.Valid {
		return json.Marshal(nt.Time.Format(customTimeFormat))
	}
	return json.Marshal("")
}

func (nt *NullDate) UnmarshalJSON(data []byte) error {
	var str string
	if err := json.Unmarshal(data, &str); err != nil {
		return err
	}

	if str == "" || str == "null" {
		nt.Valid = false
		nt.Time = time.Time{}
	} else {
		parsedTime, err := time.Parse(customTimeFormat, str)
		if err != nil {
			return err
		}

		nt.Valid = true
		nt.Time = parsedTime
	}

	return nil
}

// Custom NullDateTime that embeds sql.NullTime to overload JSON (Un)Marshalling
type NullDateTime struct {
	sql.NullTime
}

// Derived from RFC3339 - excluding timezone info
const customDateTimeFormat = "2006-01-02T15:04:05"

// Ingested records from redcap need to be stored as datetime but do not have tz
// there are entries with both the YYYY-MM-DD and YYYY-MM-DD HH:MM:SS formats
// so we must attempt to parse it in all possible formats
const redcapDateFormat = "2006-01-02"
const redcapDateTimeFormat = "2006-01-02 15:04:05"

func (nt NullDateTime) MarshalJSON() ([]byte, error) {
	if nt.Valid {
		return json.Marshal(nt.Time.Format(customDateTimeFormat))
	}
	return json.Marshal("")
}

func (nt *NullDateTime) UnmarshalJSON(data []byte) error {
	var str string
	if err := json.Unmarshal(data, &str); err != nil {
		return err
	}

	if str == "" || str == "null" {
		nt.Valid = false
		nt.Time = time.Time{}
	} else {
		parsedTime, err := time.Parse(customDateTimeFormat, str)
		if err != nil {
			// Handle entries in the YY-MM-DD format
			parsedTime, err = time.ParseInLocation(redcapDateFormat, str, time.UTC)

			// explicitly define TZ as UTC if not provided
			parsedTime = parsedTime.In(time.UTC)

			if err != nil {
				// Handle entries in the YY-MM-DD HH:MM:SS format
				parsedTime, err = time.ParseInLocation(redcapDateTimeFormat, str, time.UTC)

				// explicitly define TZ as UTC if not provided
				parsedTime = parsedTime.In(time.UTC)

				if err != nil {
					return err
				}
			}
		}

		nt.Valid = true
		nt.Time = parsedTime
	}

	return nil
}

// Custom NullString that embeds sql.NullString to overload JSON (Un)Marshalling
type NullString struct {
	sql.NullString
}

func (ns NullString) MarshalJSON() ([]byte, error) {
	if ns.Valid {
		return json.Marshal(ns.String)
	}
	return json.Marshal("")
}

func (ns *NullString) UnmarshalJSON(data []byte) error {
	var str string
	if err := json.Unmarshal(data, &str); err != nil {
		return err
	}
	ns.Valid = true
	ns.String = str
	return nil
}

func NewNullString(s string) NullString {
	return NullString{sql.NullString{String: s, Valid: true}}
}

// Custom NullInt64 that embeds sql.NullInt64 to overload JSON (Un)Marshalling
type NullInt64 struct {
	sql.NullInt64
}

func (ns NullInt64) MarshalJSON() ([]byte, error) {
	if ns.Valid {
		return json.Marshal(ns.Int64)
	}
	return json.Marshal(nil)
}

func (ns *NullInt64) UnmarshalJSON(data []byte) error {
	if string(data) == "null" {
		ns.Valid = false
		ns.Int64 = 0
		return nil
	}

	var i int64
	if err := json.Unmarshal(data, &i); err != nil {
		return err
	}
	ns.Valid = true
	ns.Int64 = i
	return nil
}

func NewNullInt64(i int64) NullInt64 {
	return NullInt64{sql.NullInt64{Int64: i, Valid: true}}
}

type NullIntArr struct {
	Arr   []int64
	Valid bool
}

func (na NullIntArr) MarshalJSON() ([]byte, error) {
	if na.Valid {
		return json.Marshal(na.Arr)
	}
	return json.Marshal(nil)
}

func (na *NullIntArr) UnmarshalJSON(data []byte) error {
	var str string
	var ids []int64

	str = string(data)

	if str == "" || str == "null" {
		na.Valid = false
		na.Arr = []int64{}
	} else {
		str = strings.Replace(str, "{", "[", 1)
		str = strings.Replace(str, "}", "]", 1)

		if err := json.Unmarshal([]byte(str), &ids); err != nil {
			return err
		}

		na.Valid = true
		na.Arr = ids
	}

	return nil
}

func (na *NullIntArr) Scan(data interface{}) error {
	if data == nil {
		na.Arr = []int64{}
		na.Valid = false
		return nil
	}

	switch dType := data.(type) {
	case []byte:
		na.UnmarshalJSON(data.([]byte))
		return nil
	case string:
		na.UnmarshalJSON([]byte(data.(string)))
		return nil
	default:
		return fmt.Errorf("type: %v cannot convert to []int64", dType)
	}
}

func (na NullIntArr) Value() (driver.Value, error) {
	if !na.Valid {
		return nil, nil
	} else {
		return json.Marshal(na.Arr)
	}
}

func NewNullIntArr(a []int64) NullIntArr {
	return NullIntArr{Arr: a, Valid: true}
}

type NullStringArr struct {
	Arr   []string
	Valid bool
}

func (na NullStringArr) MarshalJSON() ([]byte, error) {
	if na.Valid {
		return json.Marshal(na.Arr)
	}
	return json.Marshal([]string{})
}

func (na *NullStringArr) UnmarshalJSON(data []byte) error {
	var str string = string(data)
	var strs []string

	if str == "[]" {
		na.Valid = false
		na.Arr = []string{}
	} else {
		if err := json.Unmarshal([]byte(str), &strs); err != nil {
			return err
		}

		na.Valid = true
		na.Arr = strs
	}

	return nil
}

func (na *NullStringArr) unmarshalArrFromDB(data []byte) error {
	var str string = strings.Trim(string(data), "{}")

	if str == "NULL" {
		na.Valid = false
		na.Arr = []string{}
	} else {
		var strs []string

		var r []rune
		escape := false
		for _, c := range str {
			if escape {
				r = append(r, c)
				escape = false
			} else if c == '\\' {
				escape = true
			} else if c == ',' {
				strs = append(strs, strings.Trim(string(r), "\""))
				r = []rune{}
			} else {
				r = append(r, c)
			}
		}
		if string(r) != "" {
			strs = append(strs, strings.Trim(string(r), "\""))
		}

		na.Valid = true
		na.Arr = strs
	}

	return nil
}

func (na *NullStringArr) Scan(data interface{}) error {
	if data == nil {
		na.Arr = []string{}
		na.Valid = false
		return nil
	}

	switch dType := data.(type) {
	case []byte:
		na.unmarshalArrFromDB(data.([]byte))
		return nil
	case string:
		na.unmarshalArrFromDB([]byte(data.(string)))
		return nil
	default:
		return fmt.Errorf("type: %v cannot convert to []string", dType)
	}
}

func (na NullStringArr) Value() (driver.Value, error) {
	if !na.Valid {
		return nil, nil
	} else {
		return "{" + strings.Join(na.Arr, ",") + "}", nil
	}
}

func NewNullStringArr(a []string) NullStringArr {
	return NullStringArr{Arr: a, Valid: true}
}

type NullFloat64 struct {
	sql.NullFloat64
}

func (nf NullFloat64) MarshalJSON() ([]byte, error) {
	if nf.Valid {
		return json.Marshal(nf.Float64)
	}
	return json.Marshal(nil)
}

func (nf *NullFloat64) UnmarshalJSON(data []byte) error {
	if string(data) == "null" {
		nf.Valid = false
		nf.Float64 = 0
		return nil
	}

	var f float64
	if err := json.Unmarshal(data, &f); err != nil {
		return err
	}
	nf.Valid = true
	nf.Float64 = f
	return nil
}

func NewNullFloat64(f float64) NullFloat64 {
	return NullFloat64{sql.NullFloat64{Float64: f, Valid: true}}
}
