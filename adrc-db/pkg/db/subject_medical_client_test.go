package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func TestSubjectMedicalClient_ReadBySubjectID(t *testing.T) {
	subjectmedicalClient := db.NewSubjectMedicalClient(testMgr.dbClient)
	maxSubjectID, err := subjectmedicalClient.GetMaxSubjectID()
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
			name: "GET id 41",
			id:   41,
		},
		{
			name: "GET (MAX(subject_id))",
			id:   maxSubjectID,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectmedicalClient.ReadBySubjectID(tc.id)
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
