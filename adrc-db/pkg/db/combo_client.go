package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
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
	logger.DBLogger.Info("Start", "service", "comboTblClient", "function", "comboTblClient.ReadAll")

	comboTbl := []domain.ComboTbl{}

	comboTblQueryAll := fmt.Sprintf("%s\nFROM %s\n%s\n", comboTblSelectClause, tblname, orderClause)

	err := client.DBClient.DB().Select(&comboTbl, comboTblQueryAll)

	if err != nil {
		logger.DBLogger.Error("Error w/ comboTblClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&comboTbl", &comboTbl,
			"comboTblQueryAll", comboTblQueryAll), "error", err.Error(), "service", "comboTblClient", "function", "comboTblClient.ReadAll")
	}

	logger.DBLogger.Info("Done", "service", "comboTblClient", "function", "comboTblClient.ReadAll")
	return comboTbl, err
}

func (client comboTblClient) ReadStaffLocation(tblname string) ([]domain.ComboTblStaffLocation, error) {
	logger.DBLogger.Info("Start", "service", "comboTblClient", "function", "comboTblClient.ReadStaffLocation")

	comboTbl := []domain.ComboTblStaffLocation{}

	comboTblQueryAll := fmt.Sprintf("%s\nFROM %s\n%s\n", comboTblStaffLocationSelectClause, tblname, orderClause)

	err := client.DBClient.DB().Select(&comboTbl, comboTblQueryAll)

	if err != nil {
		logger.DBLogger.Error("Error w/ comboTblClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&comboTbl", &comboTbl,
			"comboTblQueryAll", comboTblQueryAll), "error", err.Error(), "service", "comboTblClient", "function", "comboTblClient.ReadStaffLocation")
	}

	logger.DBLogger.Info("Done", "service", "comboTblClient", "function", "comboTblClient.ReadStaffLocation")
	return comboTbl, err
}

func (client comboTblClient) ReadUSPSStateAbbrev(tblname string) ([]domain.ComboTblUSPSStateAbbrev, error) {
	logger.DBLogger.Info("Start", "service", "comboTblClient", "function", "comboTblClient.ReadUSPSStateAbbrev")

	comboTbl := []domain.ComboTblUSPSStateAbbrev{}

	comboTblQueryAll := fmt.Sprintf("%s\nFROM %s\n%s\n", comboTblUSPSStateAbbrevSelectClause, tblname, orderClause)

	err := client.DBClient.DB().Select(&comboTbl, comboTblQueryAll)

	if err != nil {
		logger.DBLogger.Error("Error w/ comboTblClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&comboTbl", &comboTbl,
			"comboTblQueryAll", comboTblQueryAll), "error", err.Error(), "service", "comboTblClient", "function", "comboTblClient.ReadUSPSStateAbbrev")
	}

	logger.DBLogger.Info("Done", "service", "comboTblClient", "function", "comboTblClient.ReadUSPSStateAbbrev")

	return comboTbl, err
}

func NewComboTblClient(msc domain.DBAccessor) domain.ComboTblAccessor {
	return comboTblClient{
		DBClient: msc,
	}
}

func (client comboTblClient) GetTableCount(tblname string) (int64, error) {
	logger.DBLogger.Info("Start", "service", "comboTblClient", "function", "comboTblClient.GetTableCount")

	var count int64

	comboTblQueryCount := fmt.Sprintf("SELECT COUNT(id)\n FROM %s\n", tblname)

	err := client.DBClient.DB().Get(&count, comboTblQueryCount, tblname)

	if err != nil {
		logger.DBLogger.Error("Error w/ comboTblClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&count", &count,
			"comboTblQueryCount", comboTblQueryCount,
			"tblname", tblname), "error", err.Error(), "service", "comboTblClient", "function", "comboTblClient.GetTableCount")
	}

	logger.DBLogger.Info("Done", "service", "comboTblClient", "function", "comboTblClient.GetTableCount")

	return count, err
}
