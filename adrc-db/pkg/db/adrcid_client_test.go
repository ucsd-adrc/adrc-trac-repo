package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectIdentifierClient_ReadBySubjectID(t *testing.T) {
	subjectIdentifierClient := db.NewSubjectIdentifierClient(testMgr.dbClient)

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
			got, err := subjectIdentifierClient.ReadBySubjectID(tc.id)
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

func TestSubjectIdentifierClient_Update(t *testing.T) {
	subjectIdentifierClient := db.NewSubjectIdentifierClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		seq            string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 adrc_long_id update check] id:1 (adrc_long_id => 3909): success",
			id:             1,
			seq:            "seq_non_hispanic_adrc_long_id",
			expectedFields: map[string]interface{}{"adrc_long_id": int64(3909)},
			wantErr:        false,
		},
		{
			name:           "[2 adrc_long_id update check] id:1 (adrc_long_id => 3910): success",
			id:             2,
			seq:            "seq_non_hispanic_adrc_long_id",
			expectedFields: map[string]interface{}{"adrc_long_id": int64(3910)},
			wantErr:        false,
		},
		{
			name:           "[3 check invalid id] id:0 (adrc_long_id => 3909): err no rows",
			id:             0,
			seq:            "seq_non_hispanic_adrc_long_id",
			expectedFields: map[string]interface{}{},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectIdentifierClient.Update(tc.id, tc.seq)
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			_, err = json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}
			// t.Logf("query sucessful, received: %s", jsonResult)

			if !tc.wantErr {
				ValidateQueryResponse[domain.SubjectIdentifier](got, tc.expectedFields, t)
			}
		})
	}
}
