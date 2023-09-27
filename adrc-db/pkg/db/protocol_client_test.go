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

func TestProtocolClient_ReadAll(t *testing.T) {
	t.Parallel()
	protocolClient := db.NewProtocolClient(testMgr.dbClient)

	protocols, err := protocolClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(protocols, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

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
		{
			name:     "0(SubjectAgeMax => 10): err no rows",
			id:       0,
			protocol: domain.Protocol{SubjectAgeMax: 10},
			fields:   []string{"subject_age_max"},
			// expected: getExpectedProtocol,
			wantErr: true,
		},
		{
			name:     "1(SubjectAgeMax => 10): success",
			id:       1,
			protocol: domain.Protocol{SubjectAgeMax: 10},
			fields:   []string{"subject_age_max"},
			// expected: getExpectedProtocol,
			wantErr: false,
		},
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
