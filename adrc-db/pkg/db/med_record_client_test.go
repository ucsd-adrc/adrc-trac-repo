package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestRecordClient_ReadByID(t *testing.T) {
	recordClient := db.NewMedRecordClient(testMgr.dbClient)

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

func TestMedRecordClient_Update(t *testing.T) {
	medRecordClient := db.NewMedRecordClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		medRecord      domain.MedRecord
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 date update check] id:1 (request_date => testDate): success",
			id:             1,
			medRecord:      domain.MedRecord{RequestDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"request_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (request_date => testDate): success",
			id:             1,
			medRecord:      domain.MedRecord{RequestDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"request_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (request_date => Unknown): success",
			id:             1,
			medRecord:      domain.MedRecord{RequestDate: domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expectedFields: map[string]interface{}{"request_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[2 text update check] id:1 (tel_primary => something something): success",
			id:             1,
			medRecord:      domain.MedRecord{TelPrimary: "something something"},
			expectedFields: map[string]interface{}{"tel_primary": "something something"},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:1 (tel_primary => something something): success",
			id:             1,
			medRecord:      domain.MedRecord{TelPrimary: "something something"},
			expectedFields: map[string]interface{}{"tel_primary": "something something"},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:1 (tel_primary => 'empty'): success",
			id:             1,
			medRecord:      domain.MedRecord{TelPrimary: "empty"},
			expectedFields: map[string]interface{}{"tel_primary": "empty"},
			wantErr:        false,
		},
		{
			name:           "[3 check invalid id] id:0 (tel_primary => No): err no rows",
			id:             0,
			medRecord:      domain.MedRecord{TelPrimary: "No"},
			expectedFields: map[string]interface{}{"tel_primary": nil},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := medRecordClient.Update(tc.id, tc.medRecord, fieldNames)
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
				ValidateQueryResponse[domain.MedRecord](got, tc.expectedFields, t)
			}
		})
	}
}

func TestMedRecordClient_Create(t *testing.T) {
	medRecordClient := db.NewMedRecordClient(testMgr.dbClient)

	tests := []struct {
		name      string
		medRecord domain.MedRecord
		wantErr   bool
	}{
		{
			name:      "Empty medRecord entry (invalid - no subject_id)",
			medRecord: domain.MedRecord{},
			wantErr:   true,
		},
		{
			name:      "Subject 1 - medRecord entry (valid - default\\blank)",
			medRecord: domain.MedRecord{SubjectID: 1, StaffID: 1},
			wantErr:   false,
		},
		{
			name:      "New - RequestDate -> testDate",
			medRecord: domain.MedRecord{SubjectID: 1, StaffID: 1, RequestDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:   false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_recruitment_med_record"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := medRecordClient.Create(tc.medRecord)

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
			if err := medRecordClient.DeleteByID(got.ID); err != nil {
				t.Errorf("TestMedRecordClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
