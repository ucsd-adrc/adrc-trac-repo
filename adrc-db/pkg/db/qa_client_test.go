package db_test

import (
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestQueryByIdClient_ReadSubjectRequiredLabRecordsClient(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySubjectRequiredLabRecords](testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET id 1",
			id:             1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
		},
		{
			name:           "GET id 2",
			id:             2,
			expectedFields: map[string]interface{}{"subject_id": int64(2)},
			wantErr:        false,
		},
		{
			name:           "GET id 0 (empty)",
			id:             0,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			var dest []domain.QrySubjectRequiredLabRecords
			err := queryClient.ReadByID(&dest, tc.id)
			if (err != nil) != tc.wantErr {
				t.Fatalf("expected error: %t, got: %s", tc.wantErr, err)
			}

			jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			t.Logf("query sucessful, received:\n%s", jsonResult)

			if !tc.wantErr {
				for _, got := range dest {
					ValidateQueryResponse[domain.QrySubjectRequiredLabRecords](got, tc.expectedFields, t)
				}
			}
		})
	}
}

func TestQueryByIdClient_ReadSubjectReferredLabCountsClient(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySubjectReferredLabCounts](testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET id 1",
			id:             1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
		},
		{
			name:           "GET id 2",
			id:             2,
			expectedFields: map[string]interface{}{"subject_id": int64(2)},
			wantErr:        false,
		},
		{
			name:           "GET id 0 (empty)",
			id:             0,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			var dest []domain.QrySubjectReferredLabCounts
			err := queryClient.ReadByID(&dest, tc.id)
			if (err != nil) != tc.wantErr {
				t.Fatalf("expected error: %t, got: %s", tc.wantErr, err)
			}

			jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			t.Logf("query sucessful, received:\n%s", jsonResult)

			if !tc.wantErr {
				for _, got := range dest {
					ValidateQueryResponse[domain.QrySubjectReferredLabCounts](got, tc.expectedFields, t)
				}
			}
		})
	}
}

func TestQueryAllClient_ReadSchedulingBeata(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySchedulingBeata](testMgr.dbClient)
	var dest []domain.QrySchedulingBeata

	err := queryClient.ReadAll(&dest)
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

}
