package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectReferredClient_ReadByProtocolID(t *testing.T) {
	client := db.NewSubjectReferredClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET by protocol_id 1",
			id:             1,
			expectedFields: map[string]interface{}{"protocol_id": sql.NullInt64{Int64: 1, Valid: true}},
		},
		{
			name:           "GET by protocol_id 2",
			id:             2,
			expectedFields: map[string]interface{}{"protocol_id": sql.NullInt64{Int64: 2, Valid: true}},
		},
		{
			name:           "GET by protocol_id 0",
			id:             0,
			expectedFields: map[string]interface{}{"protocol_id": sql.NullInt64{Int64: 0, Valid: true}},
		},
		{
			name:           "GET by protocol_id 7",
			id:             7,
			expectedFields: map[string]interface{}{"protocol_id": sql.NullInt64{Int64: 7, Valid: true}},
		},
		{
			name:           "GET by protocol_id 237",
			id:             237,
			expectedFields: map[string]interface{}{"protocol_id": sql.NullInt64{Int64: 237, Valid: true}},
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := client.ReadByProtocolID(tc.id)
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
			}

			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Errorf("json encoding failed, error: %s", err)
			}

			t.Logf("query response received: %s", jsonResult)

			if !tc.wantErr {
				for _, g := range got {
					ValidateQueryResponse[domain.SubjectReferred](g, tc.expectedFields, t)
				}
			}
		})
	}
}

func TestSubjectReferredClient_ReadBySubjectID(t *testing.T) {
	client := db.NewSubjectReferredClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET id 1",
			id:             1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
		},
		{
			name:           "GET id 2",
			id:             2,
			expectedFields: map[string]interface{}{"subject_id": int64(2)},
		},
		{
			name:           "GET id 0",
			id:             0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
		},
		{
			name:           "GET id 7",
			id:             7,
			expectedFields: map[string]interface{}{"subject_id": int64(7)},
		},
		{
			name:           "GET id 237",
			id:             237,
			expectedFields: map[string]interface{}{"subject_id": int64(237)},
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := client.ReadBySubjectID(tc.id)
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
			}

			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Errorf("json encoding failed, error: %s", err)
			}

			t.Logf("query response received: %s", jsonResult)

			if !tc.wantErr {
				for _, g := range got {
					ValidateQueryResponse[domain.SubjectReferred](g, tc.expectedFields, t)
				}
			}
		})
	}
}

func TestSubjectReferredClient_ReadRange(t *testing.T) {
	subjectReferredClient := db.NewSubjectReferredClient(testMgr.dbClient)

	var wantTotal int
	if err := testMgr.dbClient.DB().Get(&wantTotal, "SELECT COUNT(ID) FROM tbl_subject_referred;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table: %s", err.Error())
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_subject_referred ORDER BY id DESC limit 1;"); err != nil {
		t.Fatalf("encountered error while checking id for final entry: %s", err.Error())
	}

	tests := []struct {
		name            string
		offset          int
		limit           int
		wantLastEvalKey int
		wantErr         bool
	}{
		{
			name:            "Get whole table",
			offset:          0,
			limit:           0,
			wantLastEvalKey: int(finalKey),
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
			wantLastEvalKey: int(finalKey),
			wantErr:         false,
		},
		{
			name:            "Limit > total (whole table)",
			offset:          0,
			limit:           wantTotal + 1,
			wantLastEvalKey: int(finalKey),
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
			subjectReferreds, total, err := subjectReferredClient.ReadRange(tc.offset, tc.limit)

			var lastEvalKey int
			receivedLen := len(subjectReferreds)
			if receivedLen != 0 {
				lastEvalKey = subjectReferreds[len(subjectReferreds)-1].ID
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
			if int(receivedLen) != wantLen {
				t.Errorf("expected to receive %d entries, got: %d", wantLen, receivedLen)
			}

			if lastEvalKey != tc.wantLastEvalKey {
				t.Errorf("expected last eval key %d, got: %d", tc.wantLastEvalKey, lastEvalKey)
			}
		})
	}
}

func TestSubjectReferredClient_ReadAll(t *testing.T) {
	t.Parallel()
	subjectReferredClient := db.NewSubjectReferredClient(testMgr.dbClient)

	subjectReferreds, err := subjectReferredClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	_, err = json.MarshalIndent(subjectReferreds, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query sucessful, received: %s", jsonResult)

}
