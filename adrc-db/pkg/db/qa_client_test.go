package db_test

import (
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestQueryByIdClient_ReadSubjectReferredLabCountClient(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySubjectReferredLabCount](testMgr.dbClient)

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
			var dest []domain.QrySubjectReferredLabCount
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
					ValidateQueryResponse[domain.QrySubjectReferredLabCount](got, tc.expectedFields, t)
				}
			}
		})
	}
}

func TestQueryByIdClient_ReadOldPendingProtocolsClient(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QryOldPendingProtocols](testMgr.dbClient)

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
			var dest []domain.QryOldPendingProtocols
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
					ValidateQueryResponse[domain.QryOldPendingProtocols](got, tc.expectedFields, t)
				}
			}
		})
	}
}

func TestQueryByIdAndYrInStudyClient_ReadNursingLabelClient(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QryNursingLabel](testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		yr_in_study    int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET id 1 yr_in_study 1",
			id:             1,
			yr_in_study:    1,
			expectedFields: map[string]interface{}{"subject_id": int64(1), "yr_in_study": domain.NewNullInt64(1)},
			wantErr:        false,
		},
		{
			name:           "GET id 1 yr_in_study 2",
			id:             1,
			yr_in_study:    2,
			expectedFields: map[string]interface{}{"subject_id": int64(1), "yr_in_study": domain.NewNullInt64(2)},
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
			var dest []domain.QryNursingLabel
			err := queryClient.ReadByIDAndYrInStudy(&dest, tc.id, tc.yr_in_study)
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
					ValidateQueryResponse[domain.QryNursingLabel](got, tc.expectedFields, t)
				}
			}
		})
	}
}

func TestQueryAllClient_ReadSubjectReferredLabCountClient(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySubjectReferredLabCount](testMgr.dbClient)

	t.Run("GET ALL", func(t *testing.T) {
		var dest []domain.QrySubjectReferredLabCount
		err := queryClient.ReadAll(&dest, "")

		jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
		if err != nil {
			t.Fatalf("json encoding failed, error: %s", err)
		}

		t.Logf("query sucessful, received:\n%s", jsonResult)

		var emptyExpectedMap = map[string]interface{}{}
		for _, got := range dest {
			ValidateQueryResponse[domain.QrySubjectReferredLabCount](got, emptyExpectedMap, t)
		}
	})
}

func TestQueryAllClient_ReadSchedulingBeata(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySchedulingBeata](testMgr.dbClient)
	var dest []domain.QrySchedulingBeata

	err := queryClient.ReadAll(&dest, "")
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

}

func TestQueryAllClient_ReadBeataAlgorithm(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QryBeataAlgorithm](testMgr.dbClient)
	var dest []domain.QryBeataAlgorithm

	err := queryClient.ReadAll(&dest, "")
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

}

func TestQueryAllClient_ReadConsentAutopsy(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QryConsentAutopsy](testMgr.dbClient)
	var dest []domain.QryConsentAutopsy

	err := queryClient.ReadAll(&dest, "")
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

}

func TestQueryAllClient_ReadSubjectLabLP(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySubjectLabLP](testMgr.dbClient)
	var dest []domain.QrySubjectLabLP

	err := queryClient.ReadAll(&dest, "")
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)
}

func TestQueryAllClient_ReadSubjectLabPet(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySubjectLabPet](testMgr.dbClient)
	var dest []domain.QrySubjectLabPet

	err := queryClient.ReadAll(&dest, "")
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)
}

func TestQueryAllClient_ReadSubjectLabMri(t *testing.T) {
	t.Parallel()
	queryClient := db.NewQueryClient[domain.QrySubjectLabMri](testMgr.dbClient)
	var dest []domain.QrySubjectLabMri

	err := queryClient.ReadAll(&dest, "")
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(dest, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

}
