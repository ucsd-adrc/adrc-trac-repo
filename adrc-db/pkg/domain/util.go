package domain

import (
	"database/sql"
	"encoding/json"
	"time"
)

type NullDate struct {
	sql.NullTime
}

func (nt *NullDate) MarshalJSON() ([]byte, error) {
	if nt.Valid {
		return json.Marshal(nt.Time.Format(time.DateOnly))
	}
	return json.Marshal(nil)
}
