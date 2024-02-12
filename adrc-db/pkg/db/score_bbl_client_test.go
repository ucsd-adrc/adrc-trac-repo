package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func TestScoreBblClient_ReadBySubjectID(t *testing.T) {
	scoreBblClient := db.NewScoreBblClient(testMgr.dbClient)

	tests := []struct {
		name string
		id   int64
	}{
		{
			name: "GET subject_id 100",
			id:   100,
		},
		{
			name: "GET subject_id 2",
			id:   2,
		},
		{
			name: "GET subject_id 1000",
			id:   1000,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := scoreBblClient.ReadBySubjectID(tc.id)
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
