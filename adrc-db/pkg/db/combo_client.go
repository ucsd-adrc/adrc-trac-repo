package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const comboTblSelectClause = `
SELECT
	id,
	enum
`

const comboTblStaffLocationSelectClause = `
SELECT
	id,
	suite,
	room,
	description,
	sort_order
`

const comboTblUSPSStateAbbrevSelectClause = `
SELECT
	id,
	state,
	abbrev
`

type comboTblClient struct {
	DBClient domain.DBAccessor
}

func (client comboTblClient) ReadAll(tblname string) ([]domain.ComboTbl, error) {
	comboTbl := []domain.ComboTbl{}

	comboTblQueryAll := fmt.Sprintf("%s\nFROM %s\n%s\n", comboTblSelectClause, tblname, orderClause)

	err := client.DBClient.DB().Select(&comboTbl, comboTblQueryAll)

	return comboTbl, err
}

func (client comboTblClient) ReadStaffLocation(tblname string) ([]domain.ComboTblStaffLocation, error) {
	comboTbl := []domain.ComboTblStaffLocation{}

	comboTblQueryAll := fmt.Sprintf("%s\nFROM %s\n%s\n", comboTblStaffLocationSelectClause, tblname, orderClause)

	err := client.DBClient.DB().Select(&comboTbl, comboTblQueryAll)

	return comboTbl, err
}

func (client comboTblClient) ReadUSPSStateAbbrev(tblname string) ([]domain.ComboTblUSPSStateAbbrev, error) {
	comboTbl := []domain.ComboTblUSPSStateAbbrev{}

	comboTblQueryAll := fmt.Sprintf("%s\nFROM %s\n%s\n", comboTblUSPSStateAbbrevSelectClause, tblname, orderClause)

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

	comboTblQueryCount := fmt.Sprintf("SELECT COUNT(id)\n FROM %s\n", tblname)

	err := client.DBClient.DB().Get(&count, comboTblQueryCount, tblname)

	return count, err
}
