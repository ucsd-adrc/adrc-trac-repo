package db

import (
	"encoding/json"
	"fmt"
	"strings"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const aduserTablename = `tbl_aduser`

const aduserSelectClause = `
SELECT
	aduser,
	auth_level
`

var aduserQueryByAduser = fmt.Sprintf("%s\nFROM %s \nWHERE aduser = $1", aduserSelectClause, aduserTablename)
var AuthProtoIdsQueryByAduser = fmt.Sprintf("SELECT authorized_protocol_ids FROM %s \nWHERE aduser = $1", aduserTablename)

type aduserClient struct {
	DBClient domain.DBAccessor
}

func NewAduserClient(msc domain.DBAccessor) domain.AduserAccessor {
	return aduserClient{
		DBClient: msc,
	}
}

// ReadByAduser implements domain.AduserAccessor.
// Return Aduser entry from table by aduser.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client aduserClient) ReadByAduser(username string) (domain.Aduser, error) {
	aduser := domain.Aduser{}

	err := client.DBClient.DB().Get(&aduser, aduserQueryByAduser, username)
	if err != nil {
		return aduser, fmt.Errorf("get error, error: %s", err)
	}

	rows, err := client.DBClient.DB().Query(AuthProtoIdsQueryByAduser, username)
	if err != nil {
		return aduser, fmt.Errorf("query error, error: %s", err)
	}
	defer rows.Close()

	for rows.Next() {
		var idsString string
		var ids []int64

		if err := rows.Scan(&idsString); err != nil {
			return aduser, fmt.Errorf("scan error, error: %s", err)
		}
		idsString = strings.Replace(idsString, "{", "[", 1)
		idsString = strings.Replace(idsString, "}", "]", 1)

		if err := json.Unmarshal([]byte(idsString), &ids); err != nil {
			return aduser, fmt.Errorf("unmarshal error, error: %s", err)
		}

		aduser.AuthProtoIds = ids
	}

	return aduser, err
}
