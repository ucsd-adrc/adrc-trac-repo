package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestRecruitmentInfoClient_ReadBySubjectID(t *testing.T) {
	recruitmentInfoClient := db.NewRecruitmentInfoClient(testMgr.dbClient)

	tests := []struct {
		name           string
		subject_id     int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET by subject_id 1",
			subject_id:     1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 13",
			subject_id:     13,
			expectedFields: map[string]interface{}{"subject_id": int64(13)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 1345",
			subject_id:     1345,
			expectedFields: map[string]interface{}{"subject_id": int64(1345)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 2 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
		},
		{
			name:           "GET by subject_id 0 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := recruitmentInfoClient.ReadBySubjectID(tc.subject_id)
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
				ValidateQueryResponse[domain.RecruitmentInfo](got[0], tc.expectedFields, t)
			}
		})
	}
}

func TestRecruitmentInfoClient_Create(t *testing.T) {
	recruitmentInfoClient := db.NewRecruitmentInfoClient(testMgr.dbClient)

	tests := []struct {
		name            string
		recruitmentInfo domain.RecruitmentInfo
		wantErr         bool
	}{
		{
			name:            "Empty recruitment entry (invalid - no subject_id)",
			recruitmentInfo: domain.RecruitmentInfo{},
			wantErr:         true,
		},
		{
			name:            "Subject 1 - recruitment entry (valid - default\\blank)",
			recruitmentInfo: domain.RecruitmentInfo{SubjectID: 1},
			wantErr:         false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_recruitment"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := recruitmentInfoClient.Create(tc.recruitmentInfo)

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
			if err := recruitmentInfoClient.DeleteByID(got); err != nil {
				t.Errorf("TestRecruitmentInfoClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}

func TestRecruitmentInfoClient_Update(t *testing.T) {
	recruitmentInfoClient := db.NewRecruitmentInfoClient(testMgr.dbClient)
	testDate := time.Date(2023, 5, 18, 0, 0, 0, 0, time.Local)
	// invalidDate := time.Unix(0, 0)

	tests := []struct {
		name            string
		id              int64
		recruitmentInfo domain.RecruitmentInfo
		expectedFields  map[string]interface{}
		wantErr         bool
	}{
		{
			name:            "[1 bool update check] id:1 (exclude_all_protocols => True): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeAll: domain.NewBool(true)},
			expectedFields:  map[string]interface{}{"exclude_all_protocols": domain.NewBool(true)},
			wantErr:         false,
		},
		{
			name:            "[1 idempotency check] id:1 (exclude_all_protocols => True): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeAll: domain.NewBool(true)},
			expectedFields:  map[string]interface{}{"exclude_all_protocols": domain.NewBool(true)},
			wantErr:         false,
		},
		{
			name:            "[1 cleanup \\ reset] id:1 (exclude_all_protocols => False): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeAll: domain.NewBool(false)},
			expectedFields:  map[string]interface{}{"exclude_all_protocols": domain.NewBool(false)},
			wantErr:         false,
		},
		{
			name:            "[2 date update check] id:1 (exclude_all_date => TestDate): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:  map[string]interface{}{"exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[2 idempotency check] id:1 (exclude_all_date => TestDate): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:  map[string]interface{}{"exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[2 cleanup \\ reset] id:1 (exclude_all_date => Null): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsDate: domain.NullDate{}},
			expectedFields:  map[string]interface{}{"exclude_all_date": domain.NullDate{}},
			wantErr:         false,
		},
		{
			name:            "[3 text update check] id:1 (exclude_all_reason => \"test text change\"): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsReason: "test text change"},
			expectedFields:  map[string]interface{}{"exclude_all_reason": "test text change"},
			wantErr:         false,
		},
		{
			name:            "[3 idempotency check] id:1 (exclude_all_reason => \"test text change\"): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsReason: "test text change"},
			expectedFields:  map[string]interface{}{"exclude_all_reason": "test text change"},
			wantErr:         false,
		},
		{
			name:            "[3 cleanup \\ reset] id:1 (exclude_all_reason => Null): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsReason: ""},
			expectedFields:  map[string]interface{}{"exclude_all_reason": ""},
			wantErr:         false,
		},
		{
			name:            "[4 fkey id update check] id:1 (referral_source_id => 3): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 3},
			expectedFields:  map[string]interface{}{"referral_source_id": 3},
			wantErr:         false,
		},
		{
			name:            "[4 idempotency check] id:1 (referral_source_id => 3): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 3},
			expectedFields:  map[string]interface{}{"referral_source_id": 3},
			wantErr:         false,
		},
		{
			name:            "[4 cleanup \\ reset] id:1 (referral_source_id => 1): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 1},
			expectedFields:  map[string]interface{}{"referral_source_id": 1},
			wantErr:         false,
		},
		{
			name:            "[5 check invalid id] id:0 (exclude_all_protocols => True): err no rows",
			id:              0,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeAll: domain.NewBool(true)},
			expectedFields:  map[string]interface{}{"exclude_all_protocols": nil},
			wantErr:         true,
		},
		// {
		// 	name:            "[6 check invalid date] id:1 (exclude_all_date => Unix Epoch): err",
		// 	id:              1,
		// 	recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsDate: domain.NullDate{NullTime: sql.NullTime{Time: invalidDate, Valid: true}}},
		// 	expectedFields:  map[string]interface{}{"exclude_all_protocols": nil},
		// 	wantErr:         true,
		// },
		{
			name:            "[6 check invalid fkey id] id:1 (referral_source_id => 100): err",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 100},
			expectedFields:  map[string]interface{}{"referral_source_id": 100},
			wantErr:         true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := recruitmentInfoClient.Update(tc.id, tc.recruitmentInfo, fieldNames)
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
				ValidateQueryResponse[domain.RecruitmentInfo](got, tc.expectedFields, t)
			}
		})
	}
}
