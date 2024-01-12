package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func TestSubjectLabClient_ReadByID(t *testing.T) {
	t.Parallel()
	subjectLabClient := db.NewSubjectLabClient(testMgr.dbClient)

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
			got, err := subjectLabClient.ReadByID(tc.id)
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

func TestSubjectLabClient_ReadAll(t *testing.T) {
	t.Parallel()
	subjectLabClient := db.NewSubjectLabClient(testMgr.dbClient)

	subjectLabs, err := subjectLabClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	t.Logf("query sucessful, received subjectCognitive count: %d", len(subjectLabs))

	_, err = json.MarshalIndent(subjectLabs, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query sucessful, received: %s", jsonResult)

}
