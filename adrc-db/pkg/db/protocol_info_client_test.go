package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestProtocolInfoClient_ReadByID(t *testing.T) {
	protocolInfoClient := db.NewProtocolInfoClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET by id 1",
			id:             1,
			expectedFields: map[string]interface{}{"id": 1},
			wantErr:        false,
		},
		{
			name:           "GET by id 13",
			id:             13,
			expectedFields: map[string]interface{}{"id": 13},
			wantErr:        false,
		},
		{
			name:           "GET by id 27",
			id:             27,
			expectedFields: map[string]interface{}{"id": 27, "require_mri": domain.NewNullBool(true)},
			wantErr:        false,
		},
		{
			name:           "GET by id 2 (non-exist)",
			id:             0,
			expectedFields: map[string]interface{}{"id": 0},
			wantErr:        true,
		},
		{
			name:           "GET by id 0 (non-exist)",
			id:             0,
			expectedFields: map[string]interface{}{"id": 0},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := protocolInfoClient.ReadByID(tc.id)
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
			name:         "Empty protocol entry (valid - no id)",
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
			var expectedID int
			if err := getNextID(&expectedID, "tbl_protocol"); err != nil {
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

			if got != expectedID {
				t.Errorf("expected id: %v, got: %v", expectedID, got)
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
			protocolInfo:   domain.ProtocolInfo{AdrcEnrollIsNecessary: domain.NewNullBool(true)},
			expectedFields: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(true)},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (adrc_enroll_is_necessary => True): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{AdrcEnrollIsNecessary: domain.NewNullBool(true)},
			expectedFields: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(true)},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (adrc_enroll_is_necessary => False): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{AdrcEnrollIsNecessary: domain.NewNullBool(false)},
			expectedFields: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(false)},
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
			name:           "[4 fkey id update check] id:1 (primary_contact_staff_id => 3): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{PrimaryContactID: domain.NewNullInt64(3)},
			expectedFields: map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(3)},
			wantErr:        false,
		},
		{
			name:           "[4 idempotency check] id:1 (primary_contact_staff_id => 3): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{PrimaryContactID: domain.NewNullInt64(3)},
			expectedFields: map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(3)},
			wantErr:        false,
		},
		{
			name:           "[4 cleanup \\ reset] id:1 (primary_contact_staff_id => 1): success",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{PrimaryContactID: domain.NewNullInt64(1)},
			expectedFields: map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(1)},
			wantErr:        false,
		},
		{
			name:           "[5 check invalid id] id:0 (adrc_enroll_is_necessary => True): err no rows",
			id:             0,
			protocolInfo:   domain.ProtocolInfo{AdrcEnrollIsNecessary: domain.NewNullBool(true)},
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
			name:           "[6 check invalid fkey id] id:1 (primary_contact_staff_id => 1000): err",
			id:             1,
			protocolInfo:   domain.ProtocolInfo{PrimaryContactID: domain.NewNullInt64(1000)},
			expectedFields: map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(1000)},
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
