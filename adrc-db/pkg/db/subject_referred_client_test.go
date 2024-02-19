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
	client := db.NewSubjectReferredClient(testMgr.dbClient)

	tests := []struct {
		name            string
		id              int64
		subjectReferred domain.SubjectReferred
		expectedFields  map[string]interface{}
		wantErr         bool
	}{
		{
			name:            "[1 select-one update check] id:565 (subject_referred_status_combo => No): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusCombo: domain.NewNullString("No")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("No")},
			wantErr:         false,
		},
		{
			name:            "[1 idempotency check] id:565 (subject_referred_status_combo => No): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusCombo: domain.NewNullString("No")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("No")},
			wantErr:         false,
		},
		{
			name:            "[1 cleanup \\ reset] id:565 (subject_referred_status_combo => Unknown): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusCombo: domain.NewNullString("Unknown")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("Unknown")},
			wantErr:         false,
		},
		{
			name:            "[2 text update check] id:565 (subject_referred_status_reason => something something): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusReason: domain.NewNullString("something something")},
			expectedFields:  map[string]interface{}{"subject_referred_status_reason": domain.NewNullString("something something")},
			wantErr:         false,
		},
		{
			name:            "[2 idempotency check] id:565 (subject_referred_status_reason => something something): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusReason: domain.NewNullString("something something")},
			expectedFields:  map[string]interface{}{"subject_referred_status_reason": domain.NewNullString("something something")},
			wantErr:         false,
		},
		{
			name:            "[2 cleanup \\ reset] id:565 (subject_referred_status_reason => ''): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusReason: domain.NewNullString("")},
			expectedFields:  map[string]interface{}{"subject_referred_status_reason": domain.NewNullString("")},
			wantErr:         false,
		},
		{
			name:            "[3 select-one update check] id:565 (referral_source_combo => something something): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{ReferralSourceCombo: domain.NewNullString("something something")},
			expectedFields:  map[string]interface{}{"referral_source_combo": domain.NewNullString("something something")},
			wantErr:         false,
		},
		{
			name:            "[3 idempotency check] id:565 (referral_source_combo => something something): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{ReferralSourceCombo: domain.NewNullString("something something")},
			expectedFields:  map[string]interface{}{"referral_source_combo": domain.NewNullString("something something")},
			wantErr:         false,
		},
		{
			name:            "[3 cleanup \\ reset] id:565 (referral_source_combo => ''): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{ReferralSourceCombo: domain.NewNullString("")},
			expectedFields:  map[string]interface{}{"referral_source_combo": domain.NewNullString("")},
			wantErr:         false,
		},
		{
			name:            "[4 date update check] id:565 (subject_referred_status_date => TestDate): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:  map[string]interface{}{"subject_referred_status_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[4 idempotency check] id:565 (subject_referred_status_date => TestDate): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:  map[string]interface{}{"subject_referred_status_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[4 cleanup \\ reset] id:565 (subject_referred_status_date => Null): success",
			id:              565,
			subjectReferred: domain.SubjectReferred{StatusDate: domain.NullDate{}},
			expectedFields:  map[string]interface{}{"subject_referred_status_date": domain.NullDate{}},
			wantErr:         false,
		},
		{
			name:            "[5 check invalid id] id:0 (subject_referred_status_combo => No): err no rows",
			id:              0,
			subjectReferred: domain.SubjectReferred{StatusCombo: domain.NewNullString("No")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": nil},
			wantErr:         true,
		},
		// {
		// 	name:            "[6 check invalid date] id:1 (exclude_all_date => Unix Epoch): err",
		// 	id:              1,
		// 	recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsDate: domain.NullDate{NullTime: sql.NullTime{Time: invalidDate, Valid: true}}},
		// 	expectedFields:  map[string]interface{}{"exclude_all_protocols": nil},
		// 	wantErr:         true,
		// },
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := client.Update(tc.id, tc.subjectReferred, fieldNames, "protocol")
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
