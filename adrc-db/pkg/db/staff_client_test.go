package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func TestStaffClient_ReadByID(t *testing.T) {
	staffClient := db.NewStaffClient(testMgr.dbClient)
	maxID, err := staffClient.GetMaxID()
	if err != nil {
		t.Fatalf("GetMaxID failure: %s", err)
	}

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
		{
			name: "GET (MAX(id))",
			id:   maxID,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := staffClient.ReadByID(tc.id)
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

func TestStaffClient_ReadAll(t *testing.T) {
	t.Parallel()
	staffClient := db.NewStaffClient(testMgr.dbClient)

	staff, err := staffClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(staff, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

}
