package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const aduserTablename = `tbl_aduser`

const aduserSelectClause = `
SELECT
	aduser,
	auth_level,
	authorized_protocol_ids
`

var aduserQueryByAduser = fmt.Sprintf("%s\nFROM %s \nWHERE aduser = $1", aduserSelectClause, aduserTablename)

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
	logger.DBLogger.Info("Start", "service", "aduserClient", "function", "aduserClient.ReadByAduser")
	aduser := domain.Aduser{}

	err := client.DBClient.DB().Get(&aduser, aduserQueryByAduser, username)

	// TODO: confirm exposure of username is okay
	if err != nil {
		logger.DBLogger.Error("Error on aduserClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&aduser", &aduser,
			"aduserQueryByAduser", aduserQueryByAduser,
			"username", username), "error", err.Error(), "service", "aduserClient", "function", "aduserClient.ReadByAduser")
	}

	logger.DBLogger.Info("Done", "service", "aduserClient", "function", "aduserClient.ReadByAduser")
	return aduser, err
}
