package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestProtocolInfoClient_ReadByID(t *testing.T) {
	protocolInfoClient := db.NewProtocolInfoClient(testMgr.dbClient)

	tests := []struct {
		name           string
		protocol_id    int
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET by protocol_id 1",
			protocol_id:    1,
			expectedFields: map[string]interface{}{"protocol_id": 1},
			wantErr:        false,
		},
		{
			name:           "GET by protocol_id 13",
			protocol_id:    13,
			expectedFields: map[string]interface{}{"protocol_id": 13},
			wantErr:        false,
		},
		{
			name:           "GET by protocol_id 1345",
			protocol_id:    1345,
			expectedFields: map[string]interface{}{"protocol_id": 1345},
			wantErr:        false,
		},
		{
			name:           "GET by protocol_id 2 (non-exist)",
			protocol_id:    0,
			expectedFields: map[string]interface{}{"protocol_id": 0},
			wantErr:        true,
		},
		{
			name:           "GET by protocol_id 0 (non-exist)",
			protocol_id:    0,
			expectedFields: map[string]interface{}{"protocol_id": 0},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := protocolInfoClient.ReadByID(tc.protocol_id)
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
				ValidateQueryResponse[domain.ProtocolInfo](got, tc.expectedFields, t)
			}
		})
	}
}

func TestProtocolInfoClient_Create(t *testing.T) {
	protocolInfoClient := db.NewProtocolInfoClient(testMgr.dbClient)

	tests := []struct {
		name         string
		protocolInfo domain.ProtocolInfo
		wantErr      bool
	}{
		{
			name:         "Empty protocol entry (valid - no protocol_id)",
			protocolInfo: domain.ProtocolInfo{},
			wantErr:      false,
		},
		{
			name:         "Existing protocol entry 1 - protocol entry (invalid - default\\blank)",
			protocolInfo: domain.ProtocolInfo{ID: 1},
			wantErr:      false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int
			if err := getNextID(&expectedId, "tbl_protocol"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := protocolInfoClient.Create(tc.protocolInfo)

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
			if err := protocolInfoClient.DeleteByID(got); err != nil {
				t.Errorf("TestProtocolInfoClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}

func TestProtocolInfoClient_Update(t *testing.T) {
	protocolInfoClient := db.NewProtocolInfoClient(testMgr.dbClient)
	testDate := time.Date(2023, 5, 18, 0, 0, 0, 0, time.Local)
	// invalidDate := time.Unix(0, 0)

	tests := []struct {
		name           string
		id             int
		protocolInfo   domain.ProtocolInfo
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 bool update check] id:1 (adrc_enroll_is_necessary => True): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{AdrcEnrollIsNecessary: domain.NewBool(true)},
			expectedFields: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewBool(true)},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (adrc_enroll_is_necessary => True): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{AdrcEnrollIsNecessary: domain.NewBool(true)},
			expectedFields: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewBool(true)},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (adrc_enroll_is_necessary => False): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{AdrcEnrollIsNecessary: domain.NewBool(false)},
			expectedFields: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewBool(false)},
			wantErr:        false,
		},
		{
			name:           "[2 date update check] id:1 (funding_start_date => TestDate): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{FundingStartDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"funding_start_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:1 (funding_start_date => TestDate): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{FundingStartDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"funding_start_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:1 (funding_start_date => Null): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{FundingStartDate: domain.NullDate{}},
			expectedFields: map[string]interface{}{"funding_start_date": domain.NullDate{}},
			wantErr:        false,
		},
		{
			name:           "[3 text update check] id:1 (require_other_note => \"test text change\"): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{RequireOtherNote: "test text change"},
			expectedFields: map[string]interface{}{"require_other_note": "test text change"},
			wantErr:        false,
		},
		{
			name:           "[3 idempotency check] id:1 (require_other_note => \"test text change\"): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{RequireOtherNote: "test text change"},
			expectedFields: map[string]interface{}{"require_other_note": "test text change"},
			wantErr:        false,
		},
		{
			name:           "[3 cleanup \\ reset] id:1 (require_other_note => Null): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{RequireOtherNote: ""},
			expectedFields: map[string]interface{}{"require_other_note": ""},
			wantErr:        false,
		},
		{
			name:           "[4 fkey id update check] id:1 (funding_src_id => 3): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{FundingSrcId: 3},
			expectedFields: map[string]interface{}{"funding_src_id": 3},
			wantErr:        false,
		},
		{
			name:           "[4 idempotency check] id:1 (funding_src_id => 3): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{FundingSrcId: 3},
			expectedFields: map[string]interface{}{"funding_src_id": 3},
			wantErr:        false,
		},
		{
			name:           "[4 cleanup \\ reset] id:1 (funding_src_id => 1): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{FundingSrcId: 1},
			expectedFields: map[string]interface{}{"funding_src_id": 1},
			wantErr:        false,
		},
		{
			name:           "[5 check invalid id] id:0 (adrc_enroll_is_necessary => True): err no rows",
			id:             0,
			protocolInfo:   domain.ProtocolInfo{AdrcEnrollIsNecessary: domain.NewBool(true)},
			expectedFields: map[string]interface{}{"adrc_enroll_is_necessary": nil},
			wantErr:        true,
		},
		// {
		// 	name:            "[6 check invalid date] id:1 (funding_start_date => Unix Epoch): err",
		// 	id:              1,
		// 	protocolInfo: domain.ProtocolInfo{FundingStartDate: domain.NullDate{NullTime: sql.NullTime{Time: invalidDate, Valid: true}}},
		// 	expectedFields:  map[string]interface{}{"adrc_enroll_is_necessary": nil},
		// 	wantErr:         true,
		// },
		{
			name:           "[6 check invalid fkey id] id:1 (funding_src_id => 100): err",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{FundingSrcId: 100},
			expectedFields: map[string]interface{}{"funding_src_id": 100},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := protocolInfoClient.Update(tc.id, tc.protocolInfo, fieldNames)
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
				ValidateQueryResponse[domain.ProtocolInfo](got, tc.expectedFields, t)
			}
		})
	}
}
