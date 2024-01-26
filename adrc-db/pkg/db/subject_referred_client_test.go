package db_test

import (
	"database/sql"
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

			// jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			// if err != nil {
			// 	t.Errorf("json encoding failed, error: %s", err)
			// }
			// t.Logf("query response received: %s", jsonResult)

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

			// jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			// if err != nil {
			// 	t.Errorf("json encoding failed, error: %s", err)
			// }
			// t.Logf("query response received: %s", jsonResult)

			if !tc.wantErr {
				for _, g := range got {
					ValidateQueryResponse[domain.SubjectReferred](g, tc.expectedFields, t)
				}
			}
		})
	}
}
