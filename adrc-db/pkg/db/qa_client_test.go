package db_test

import (
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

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
			name:           "GET id 39",
			id:             39,
			expectedFields: map[string]interface{}{"subject_id": int64(39)},
			wantErr:        false,
		},
		{
			name:           "GET id 624",
			id:             624,
			expectedFields: map[string]interface{}{"subject_id": int64(624)},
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

func TestQueryAllClient_ReadSubjectReferredLabCountsClient(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySubjectReferredLabCounts](testMgr.dbClient)

	t.Run("GET ALL", func(t *testing.T) {
		var dest []domain.QrySubjectReferredLabCounts
		err := queryClient.ReadAll(&dest)

		jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
		if err != nil {
			t.Fatalf("json encoding failed, error: %s", err)
		}

		t.Logf("query sucessful, received:\n%s", jsonResult)

		var emptyExpectedMap = map[string]interface{}{}
		for _, got := range dest {
			ValidateQueryResponse[domain.QrySubjectReferredLabCounts](got, emptyExpectedMap, t)
		}
	})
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
