package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

// const comboTablename = `$1`
const comboTblSelectClause = `
SELECT
	id,
	enum
`

var comboTblQueryAll = fmt.Sprintf("%s\nFROM $1\n%s\n", comboTblSelectClause, orderClause)

// var comboQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $2\n%s", comboSelectClause, comboTablename, orderClause)
var comboTblQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM $1
`)

/*var comboQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, comboTablename)
*/

type comboTblClient struct {
	DBClient domain.DBAccessor
}

func (client comboTblClient) ReadAll(tblname string) ([]domain.ComboTbl, error) {
	combotbl := []domain.ComboTbl{}

	err := client.DBClient.DB().Select(&combotbl, comboTblQueryAll, tblname)

	return combotbl, err
}

func NewComboTblClient(msc domain.DBAccessor) domain.ComboTblAccessor {
	return comboTblClient{
		DBClient: msc,
	}
}

func (client comboTblClient) GetTableCount(tblname string) (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, comboTblQueryCount, tblname)

	return count, err
}
