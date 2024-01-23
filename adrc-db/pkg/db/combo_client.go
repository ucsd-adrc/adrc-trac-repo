package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

//var comboTablename string

const comboTblSelectClause = `
SELECT
	id,
	enum
`

//var comboTblQueryAll string

//var comboTblQueryCount string

/*var comboQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, comboTablename)
*/

type comboTblClient struct {
	DBClient domain.DBAccessor
}

func (client comboTblClient) ReadAll(tblname string) ([]domain.ComboTbl, error) {
	comboTbl := []domain.ComboTbl{}

	//comboTablename = tblname

	comboTblQueryAll := fmt.Sprintf("%s\nFROM %s\n%s\n", comboTblSelectClause, tblname /*comboTablename*/, orderClause)

	err := client.DBClient.DB().Select(&comboTbl, comboTblQueryAll)

	return comboTbl, err
}

func NewComboTblClient(msc domain.DBAccessor) domain.ComboTblAccessor {
	return comboTblClient{
		DBClient: msc,
	}
}

func (client comboTblClient) GetTableCount(tblname string) (int64, error) {
	var count int64

	comboTblQueryCount := fmt.Sprintf("SELECT COUNT(id)\n FROM %s\n", tblname /*comboTablename*/)

	err := client.DBClient.DB().Get(&count, comboTblQueryCount, tblname)

	return count, err
}
