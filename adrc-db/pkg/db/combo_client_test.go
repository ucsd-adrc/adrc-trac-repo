package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func TestComboTblClient_ReadAll(t *testing.T) {
	comboTblClient := db.NewComboTblClient(testMgr.dbClient)

	tests := []struct {
		name    string
		tblname string
	}{
		{
			name:    "GET combo_facilitating_program",
			tblname: "combo_facilitating_program",
		},
		{
			name:    "GET combo_referral_src",
			tblname: "combo_referral_src",
		},
		{
			name:    "GET combo_scanner_location",
			tblname: "combo_scanner_location",
		},
		{
			name:    "GET combo_demographic_gender",
			tblname: "combo_demographic_gender",
		},
		{
			name:    "GET combo_staff_location",
			tblname: "combo_staff_location",
		},
		{
			name:    "GET combo_usps_state_abbrev",
			tblname: "combo_usps_state_abbrev",
		},
		{
			name:    "GET combo_scanner_availability",
			tblname: "combo_scanner_availability",
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if tc.tblname == "combo_staff_location" {
				got, err := comboTblClient.ReadStaffLocation(tc.tblname)
				if err != nil && err != sql.ErrNoRows {
					t.Fatalf("query failed, error: %s", err)
				}

				jsonResult, err := json.MarshalIndent(got, "\n", "  ")
				if err != nil {
					t.Fatalf("json encoding failed, error: %s", err)
				}

				t.Logf("query sucessful, received: %s", jsonResult)
			} else if tc.tblname == "combo_usps_state_abbrev" {
				got, err := comboTblClient.ReadUSPSStateAbbrev(tc.tblname)
				if err != nil && err != sql.ErrNoRows {
					t.Fatalf("query failed, error: %s", err)
				}

				jsonResult, err := json.MarshalIndent(got, "\n", "  ")
				if err != nil {
					t.Fatalf("json encoding failed, error: %s", err)
				}

				t.Logf("query sucessful, received: %s", jsonResult)
			} else {
				got, err := comboTblClient.ReadAll(tc.tblname)
				if err != nil && err != sql.ErrNoRows {
					t.Fatalf("query failed, error: %s", err)
				}

				jsonResult, err := json.MarshalIndent(got, "\n", "  ")
				if err != nil {
					t.Fatalf("json encoding failed, error: %s", err)
				}

				t.Logf("query sucessful, received: %s", jsonResult)
			}

		})
	}
}
