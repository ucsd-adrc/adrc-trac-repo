package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func TestSubjectCognitiveClient_ReadByID(t *testing.T) {
	t.Parallel()
	subjectCognitiveClient := db.NewSubjectCognitiveClient(testMgr.dbClient)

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
			got, err := subjectCognitiveClient.ReadByID(tc.id)
			if err != nil && err != sql.ErrNoRows {
				t.Fatalf("query failed, error: %s", err)
			}

			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			if tc.id != 0 && got.ID != tc.id {
				t.Fatalf("Expected %d, received: %d", tc.id, got.ID)
			}

			t.Logf("query sucessful, received: %s", jsonResult)
		})
	}
}

func TestSubjectCognitiveClient_ReadAll(t *testing.T) {
	t.Parallel()
	subjectCognitiveClient := db.NewSubjectCognitiveClient(testMgr.dbClient)

	subjectCogs, err := subjectCognitiveClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	_, err = json.MarshalIndent(subjectCogs, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query sucessful, received: %s", jsonResult)

}
