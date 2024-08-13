package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestAdrcidClient_ReadBySubjectID(t *testing.T) {
	adrcidClient := db.NewAdrcidClient(testMgr.dbClient)

	tests := []struct {
		name string
		id   int64
	}{
		{
			name: "GET id 1",
			id:   1,
		},
		{
			name: "GET id 2",
			id:   2,
		},
		{
			name: "GET id 0",
			id:   0,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := adrcidClient.ReadBySubjectID(tc.id)
			if err != nil && err != sql.ErrNoRows {
				t.Fatalf("query failed, error: %s", err)
			}

			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			t.Logf("query sucessful, received: %s", jsonResult)
		})
	}
}

func TestAdrcidClient_Update(t *testing.T) {
	adrcidClient := db.NewAdrcidClient(testMgr.dbClient)

	tx := testMgr.dbClient.DB().MustBegin()
	query := `select setval('seq_non_hispanic_adrcid', 3909, false)`
	namedStmt, err := tx.PrepareNamed(query)

	if err != nil {
		t.Errorf("adrcidClient.Update UpdateStatement error: %s", err)
		return
	}

	if _, err := namedStmt.Exec(domain.Adrcid{}); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			t.Errorf("adrcidClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			return
		}
		t.Errorf("adrcidClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		return
	}

	if commitErr := tx.Commit(); commitErr != nil {
		t.Errorf("UPDATE failure on adrcid! Unable to complete transactions, error: %s", commitErr)
		return
	}

	tests := []struct {
		name           string
		id             int64
		seq            string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 adrcid update check] id:2 (adrcid => 3909): success",
			id:             2,
			seq:            "seq_non_hispanic_adrcid",
			expectedFields: map[string]interface{}{"adrcid": int64(3909)},
			wantErr:        false,
		},
		{
			// Known to fail inconsistently
			name:           "[2 adrcid update check] id:2 (adrcid => 3910): success",
			id:             2,
			seq:            "seq_non_hispanic_adrcid",
			expectedFields: map[string]interface{}{"adrcid": int64(3910)},
			wantErr:        false,
		},
		{
			name:           "[3 check invalid id] id:0 (adrcid => 3909): err no rows",
			id:             0,
			seq:            "seq_non_hispanic_adrcid",
			expectedFields: map[string]interface{}{},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := adrcidClient.Update(tc.id, tc.seq)
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			_, err = json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}
			// t.Logf("query sucessful, received: %s", jsonResult)

			if !tc.wantErr {
				ValidateQueryResponse[domain.Adrcid](got, tc.expectedFields, t)
			}
		})
	}
}
