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

func TestSubjectCognitiveClient_ReadRange(t *testing.T) {
	subjectCognitiveClient := db.NewSubjectCognitiveClient(testMgr.dbClient)
	// createBy := "test_SubjectCognitiveClientCreate"

	// for i := 0; i < 100; i++ {
	// 	_, err := subjectCognitiveClient.Create(domain.SubjectCognitive{
	// 		CreateBy: createBy,
	// 		MoCA:     int64(i + 1),
	// 	})
	// 	if err != nil {
	// 		t.Fatalf("encountered error while initializing table with subject cognitives (%02d/20): %s", i, err)
	// 	}
	// }
	var wantTotal int64
	if err := testMgr.dbClient.DB().Get(&wantTotal, "SELECT COUNT(ID) FROM tbl_subject_cognitive;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT ID FROM tbl_subject_cognitive ORDER BY ID DESC limit 1;"); err != nil {
		t.Fatalf(err.Error())
		t.Fatalf("encountered error while checking id for final entry")

	}

	tests := []struct {
		name            string
		offset          int64
		limit           int64
		wantLastEvalKey int64
		wantErr         bool
	}{
		{
			name:            "Get whole table",
			offset:          0,
			limit:           0,
			wantLastEvalKey: int64(finalKey),
			wantErr:         false,
		},
		{
			name:            "Page 1-10",
			offset:          0,
			limit:           10,
			wantLastEvalKey: 10,
			wantErr:         false,
		},
		{
			name:            "Page 10-20",
			offset:          10,
			limit:           10,
			wantLastEvalKey: 20,
			wantErr:         false,
		},
		{
			name:            "Page 10-...",
			offset:          10,
			limit:           0,
			wantLastEvalKey: int64(finalKey),
			wantErr:         false,
		},
		{
			name:            "Limit > total (whole table)",
			offset:          0,
			limit:           wantTotal + 1,
			wantLastEvalKey: int64(finalKey),
			wantErr:         false,
		},
		{
			name:            "Offset (-1) treated as (0)",
			offset:          -1,
			limit:           10,
			wantLastEvalKey: 10,
			wantErr:         false,
		},
		{
			name:            "Invalid limit (-1)",
			offset:          0,
			limit:           -1,
			wantLastEvalKey: 0,
			wantErr:         true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			subjectCognitives, total, err := subjectCognitiveClient.ReadRange(tc.offset, tc.limit)

			var lastEvalKey int64
			receivedLen := len(subjectCognitives)
			if receivedLen != 0 {
				lastEvalKey = subjectCognitives[len(subjectCognitives)-1].ID
			}
			// check if error is expected
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			if total != wantTotal {
				t.Errorf("expected total entries to be %d, got: %d", wantTotal, total)
			}

			wantLen := total
			if tc.limit != 0 {
				wantLen = min(tc.limit, total-tc.offset)
			}
			if tc.limit < 0 {
				wantLen = 0
			}
			if int64(receivedLen) != wantLen {
				t.Errorf("expected to receive %d entries, got: %d", wantLen, receivedLen)
			}

			if lastEvalKey != tc.wantLastEvalKey {
				t.Errorf("expected last eval key %d, got: %d", tc.wantLastEvalKey, lastEvalKey)
			}
		})
	}
}
