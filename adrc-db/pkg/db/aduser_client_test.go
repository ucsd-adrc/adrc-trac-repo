package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestAduserClient_ReadByAduser(t *testing.T) {
	t.Parallel()
	aduserClient := db.NewAduserClient(testMgr.dbClient)

	tests := []struct {
		name           string
		username       string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET aduser Jo",
			username:       "Jo",
			expectedFields: map[string]interface{}{"aduser": "Jo", "auth_level": domain.NewNullString("admin"), "authorized_protocol_ids": domain.NewNullIntArr([]int64{1, 2, 3})},
			wantErr:        false,
		},
		{
			name:           "GET aduser Jonathan",
			username:       "Jonathan",
			expectedFields: map[string]interface{}{"aduser": "Jonathan", "auth_level": domain.NullString{NullString: sql.NullString{String: "", Valid: false}}, "authorized_protocol_ids": domain.NewNullIntArr([]int64{5})},
			wantErr:        false,
		},
		{
			name:           "GET aduser somemail",
			username:       "somemail",
			expectedFields: map[string]interface{}{"aduser": "somemail", "auth_level": domain.NewNullString("staff"), "authorized_protocol_ids": domain.NullIntArr{Arr: []int64{}, Valid: false}},
			wantErr:        false,
		},
		{
			name:           "GET aduser  (empty)",
			username:       "",
			expectedFields: map[string]interface{}{},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := aduserClient.ReadByAduser(tc.username)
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
				ValidateQueryResponse[domain.Aduser](got, tc.expectedFields, t)
			}
		})
	}
}
