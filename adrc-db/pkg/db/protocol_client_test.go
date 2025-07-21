package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestProtocolClient_ReadByID(t *testing.T) {
	recordClient := db.NewProtocolClient(testMgr.dbClient)

	tests := []struct {
		name string
		id   int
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
			name: "GET id 237",
			id:   237,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := recordClient.ReadByID(tc.id)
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

func TestProtocolClient_ReadRange(t *testing.T) {
	protocolClient := db.NewProtocolClient(testMgr.dbClient)

	var wantTotal int
	if err := testMgr.dbClient.DB().Get(&wantTotal, "SELECT COUNT(ID) FROM tbl_protocol;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_protocol ORDER BY title DESC limit 1;"); err != nil {
		t.Fatalf("encountered error while checking id for final entry")
	}

	finalKeyById := 0
	if err := testMgr.dbClient.DB().Get(&finalKeyById, "SELECT id FROM tbl_protocol ORDER BY id DESC limit 1;"); err != nil {
		t.Fatalf("encountered error while checking id for final entry")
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
			wantLastEvalKey: int(finalKeyById),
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
			protocols, total, err := protocolClient.ReadRange(tc.offset, tc.limit)

			var lastEvalKey int
			receivedLen := len(protocols)
			if receivedLen != 0 {
				lastEvalKey = protocols[len(protocols)-1].ID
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

func TestProtocolClient_ReadAll(t *testing.T) {
	t.Parallel()
	protocolClient := db.NewProtocolClient(testMgr.dbClient)

	protocols, err := protocolClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	_, err = json.MarshalIndent(protocols, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query sucessful, received: %s", jsonResult)

}

func TestProtocolClient_Update(t *testing.T) {
	recordClient := db.NewProtocolClient(testMgr.dbClient)

	// getExpectedProtocol := func(id int) (domain.Protocol, error) {
	// 	return recordClient.ReadByID(id)
	// }

	tests := []struct {
		name     string
		id       int
		protocol domain.Protocol
		fields   []string
		// expected func(id int) (domain.Protocol, error)
		wantErr bool
	}{
		// {
		// 	name:     "0(SubjectAgeMax => 10): err no rows",
		// 	id:       0,
		// 	protocol: domain.Protocol{SubjectAgeMax: 10},
		// 	fields:   []string{"subject_age_max"},
		// 	// expected: getExpectedProtocol,
		// 	wantErr: true,
		// },
		// {
		// 	name:     "1(SubjectAgeMax => 10): success",
		// 	id:       1,
		// 	protocol: domain.Protocol{SubjectAgeMax: 10},
		// 	fields:   []string{"subject_age_max"},
		// 	// expected: getExpectedProtocol,
		// 	wantErr: false,
		// },
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := recordClient.Update(tc.id, tc.protocol, tc.fields)
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}
			t.Logf("query sucessful, received: %s", jsonResult)

			// exp, _ := tc.expected(tc.id)
			// if got != exp {
			// 	t.Errorf("expected: %v, got: %v", exp, got)
			// }
		})
	}

}
