package db_test

import (
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestAdrContactClient_ReadByID(t *testing.T) {
	t.Parallel()
	AdrccontactClient := db.NewAdrccontactClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET id 1",
			id:             1,
			expectedFields: map[string]interface{}{"id": int64(1)},
			wantErr:        false,
		},
		{
			name:           "GET id 2 (empty)",
			id:             2,
			expectedFields: map[string]interface{}{"id": int64(2)},
			wantErr:        false,
		},
		{
			name:           "GET id 0 (empty)",
			id:             0,
			expectedFields: map[string]interface{}{"id": int64(0)},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := AdrccontactClient.ReadByID(tc.id)
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}
			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			t.Logf("query successful, received: %s", jsonResult)

			if !tc.wantErr {
				ValidateQueryResponse[domain.Adrccontact](got, tc.expectedFields, t)
			}
		})
	}
}
