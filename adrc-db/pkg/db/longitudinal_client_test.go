package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestLongitudinalClient_ReadBySubjectID(t *testing.T) {
	recordClient := db.NewLongitudinalClient(testMgr.dbClient)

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
			got, err := recordClient.ReadBySubjectID(tc.id)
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

func TestLongitudinalClient_Update(t *testing.T) {
	longitudinalClient := db.NewLongitudinalClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		longitudinal   domain.Longitudinal
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 date update check] id:1 (demographic_consent_version_date => testDate): success",
			id:             1,
			longitudinal:   domain.Longitudinal{Demographic_consent_version_date: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (demographic_consent_version_date => testDate): success",
			id:             1,
			longitudinal:   domain.Longitudinal{Demographic_consent_version_date: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (demographic_consent_version_date => ''): success",
			id:             1,
			longitudinal:   domain.Longitudinal{Demographic_consent_version_date: domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expectedFields: map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[2 text update check] id:1 (wants_diagnosis => something something): success",
			id:             1,
			longitudinal:   domain.Longitudinal{Wants_diagnosis: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"wants_diagnosis": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:1 (wants_diagnosis => something something): success",
			id:             1,
			longitudinal:   domain.Longitudinal{Wants_diagnosis: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"wants_diagnosis": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:1 (wants_diagnosis => ''): success",
			id:             1,
			longitudinal:   domain.Longitudinal{Wants_diagnosis: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"wants_diagnosis": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[3 bool update check] id:1 (subject_status_adrc_xfer => Yes): success",
			id:             1,
			longitudinal:   domain.Longitudinal{Subject_status_adrc_xfer: domain.NewNullString("Yes")},
			expectedFields: map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("Yes")},
			wantErr:        false,
		},
		{
			name:           "[3 idempotency check] id:1 (subject_status_adrc_xfer => Yes): success",
			id:             1,
			longitudinal:   domain.Longitudinal{Subject_status_adrc_xfer: domain.NewNullString("Yes")},
			expectedFields: map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("Yes")},
			wantErr:        false,
		},
		{
			name:           "[3 cleanup \\ reset] id:1 (subject_status_adrc_xfer => ''): success",
			id:             1,
			longitudinal:   domain.Longitudinal{Subject_status_adrc_xfer: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[4 check invalid id] id:0 (wants_diagnosis => No): err no rows",
			id:             0,
			longitudinal:   domain.Longitudinal{Wants_diagnosis: domain.NewNullString("No")},
			expectedFields: map[string]interface{}{"wants_diagnosis": nil},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := longitudinalClient.Update(tc.id, tc.longitudinal, fieldNames)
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
				ValidateQueryResponse[domain.Longitudinal](got, tc.expectedFields, t)
			}
		})
	}
}

func TestLongitudinalClient_Create(t *testing.T) {
	longitudinalClient := db.NewLongitudinalClient(testMgr.dbClient)

	tests := []struct {
		name         string
		longitudinal domain.Longitudinal
		wantErr      bool
	}{
		{
			name:         "Subject 1 - longitudinal entry (valid - default\\blank)",
			longitudinal: domain.Longitudinal{Feedback_to: domain.NewNullString("Yes"), FirstName: "Jonathan", LastName: "Joestar"},
			wantErr:      false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := longitudinalClient.Create(tc.longitudinal)

			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			if tc.wantErr {
				return
			}

			if got != expectedId {
				t.Errorf("expected id: %v, got: %v", expectedId, got)
			}

			// cleanup afterwards
			if err := longitudinalClient.DeleteByID(got); err != nil {
				t.Errorf("TestLongitudinalClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
