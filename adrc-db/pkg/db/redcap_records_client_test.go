package db_test

import (
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func TestRedcapRecordsClient_IngestRecords(t *testing.T) {
	t.Parallel()
	redcapRecordsClient := db.NewRedcapRecordsClient(testMgr.dbClient)

	tests := []struct {
		name           string
		username       string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET",
			username:       "Jo",
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := redcapRecordsClient.IngestRecords()
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}
			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			t.Logf("query successful, received: %s", jsonResult)

			/*if !tc.wantErr {
				ValidateQueryResponse[domain.RedcapRecords](got, tc.expectedFields, t)
			}*/
		})
	}
}
