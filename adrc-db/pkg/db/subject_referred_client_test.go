package db_test

import (
	"database/sql"
	"encoding/json"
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
			expectedFields: map[string]interface{}{"protocol_id": domain.NewNullInt64(1)},
		},
		{
			name:           "GET by protocol_id 2",
			id:             2,
			expectedFields: map[string]interface{}{"protocol_id": domain.NewNullInt64(2)},
		},
		{
			name:           "GET by protocol_id 0",
			id:             0,
			expectedFields: map[string]interface{}{"protocol_id": domain.NewNullInt64(0)},
		},
		{
			name:           "GET by protocol_id 7",
			id:             7,
			expectedFields: map[string]interface{}{"protocol_id": domain.NewNullInt64(7)},
		},
		{
			name:           "GET by protocol_id 237",
			id:             237,
			expectedFields: map[string]interface{}{"protocol_id": domain.NewNullInt64(237)},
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

func TestSubjectReferredClient_Update(t *testing.T) {
	subjectReferredClient := db.NewSubjectReferredClient(testMgr.dbClient)

	tests := []struct {
		name            string
		id              int64
		subjectReferred domain.SubjectReferred
		expectedFields  map[string]interface{}
		wantErr         bool
	}{
		{
			name:            "[1 date update check] id:565 (subject_referred_status_date => testDate): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:  map[string]interface{}{"subject_referred_status_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[1 idempotency check] id:565 (subject_referred_status_date => testDate): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:  map[string]interface{}{"subject_referred_status_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[1 cleanup \\ reset] id:565 (subject_referred_status_date => ''): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusDate: domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expectedFields:  map[string]interface{}{"subject_referred_status_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[2 text update check] id:565 (contact_dx => something something): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{ContactDiagnosis: domain.NewNullString("something something")},
			expectedFields:  map[string]interface{}{"contact_dx": domain.NewNullString("something something")},
			wantErr:         false,
		},
		{
			name:            "[2 idempotency check] id:565 (contact_dx => something something): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{ContactDiagnosis: domain.NewNullString("something something")},
			expectedFields:  map[string]interface{}{"contact_dx": domain.NewNullString("something something")},
			wantErr:         false,
		},
		{
			name:            "[2 cleanup \\ reset] id:565 (contact_dx => ''): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{ContactDiagnosis: domain.NewNullString("")},
			expectedFields:  map[string]interface{}{"contact_dx": domain.NewNullString("")},
			wantErr:         false,
		},
		{
			name:            "[3 check invalid id] id:0 (referral_source_combo => No): err no rows",
			id:              0,
			subjectReferred: domain.SubjectReferred{ReferralSourceCombo: domain.NewNullString("No")},
			expectedFields:  map[string]interface{}{"referral_source_combo": nil},
			wantErr:         true,
		},
		{
			name:            "[4 enrollment_date trigger set] id:565 (subject_referred_status_combo => 'ENROLLED\\CONSENTED')",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusCombo: domain.NewNullString("ENROLLED/CONSENTED")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[4 enrollment_date persistence] id:565 (subject_referred_status_combo => 'NA')",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusCombo: domain.NewNullString("NA")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("NA"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[4 enrollment_date persistence 2] id:565 (subject_referred_status_combo => 'ENROLLED\\CONSENTED')",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusCombo: domain.NewNullString("ENROLLED/CONSENTED")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:         false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := subjectReferredClient.Update(tc.id, tc.subjectReferred, fieldNames)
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
				ValidateQueryResponse[domain.SubjectReferred](got, tc.expectedFields, t)
			}
		})
	}
}

func TestSubjectReferredClient_Create(t *testing.T) {
	subjectReferredClient := db.NewSubjectReferredClient(testMgr.dbClient)

	tests := []struct {
		name            string
		subjectReferred domain.SubjectReferred
		wantErr         bool
	}{
		{
			name:            "Empty subjectReferred entry (invalid - no subject_id)",
			subjectReferred: domain.SubjectReferred{},
			wantErr:         true,
		},
		{
			name:            "Subject 1 - subjectReferred entry (valid - default\\blank)",
			subjectReferred: domain.SubjectReferred{SubjectID: 1, FirstName: "joe", LastName: "jim"},
			wantErr:         false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_referred"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := subjectReferredClient.Create(tc.subjectReferred)

			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			if tc.wantErr {
				return
			}

			if got.ID != expectedId {
				t.Errorf("expected id: %v, got: %v", expectedId, got)
			}

			// cleanup afterwards
			if err := subjectReferredClient.DeleteByID(got.ID); err != nil {
				t.Errorf("TestSubjectReferredClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
