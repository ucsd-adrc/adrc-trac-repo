package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func TestContactsClient_ReadBySubjectID(t *testing.T) {
	contactsClient := db.NewContactsClient(testMgr.dbClient)
	maxID, err := contactsClient.GetMaxID()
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
			name: "GET id 4",
			id:   4,
		},
		{
			name: "GET id 3",
			id:   3,
		},
		{
			name: "GET (MAX(id))",
			id:   maxID,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := contactsClient.ReadBySubjectID(tc.id)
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
