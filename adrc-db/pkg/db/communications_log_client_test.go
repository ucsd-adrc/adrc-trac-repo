package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestCommunicationsLogClient_ReadByID(t *testing.T) {
	communicationsLogClient := db.NewCommunicationsLogClient(testMgr.dbClient)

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
			got, err := communicationsLogClient.ReadBySubjectID(tc.id)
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

func TestCommunicationsLogClient_Update(t *testing.T) {
	communicationsLogClient := db.NewCommunicationsLogClient(testMgr.dbClient)

	tests := []struct {
		name              string
		id                int64
		communicationsLog domain.CommunicationsLog
		expectedFields    map[string]interface{}
		wantErr           bool
	}{
		{
			name:              "[1 date update check] id:1 (contact_date_and_time => testDate): success",
			id:                1,
			communicationsLog: domain.CommunicationsLog{ContactDateTime: domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:    map[string]interface{}{"contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:           false,
		},
		{
			name:              "[1 idempotency check] id:1 (contact_date_and_time => testDate): success",
			id:                1,
			communicationsLog: domain.CommunicationsLog{ContactDateTime: domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:    map[string]interface{}{"contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:           false,
		},
		{
			name:              "[1 cleanup \\ reset] id:1 (contact_date_and_time => Unknown): success",
			id:                1,
			communicationsLog: domain.CommunicationsLog{ContactDateTime: domain.NullDateTime{NullTime: sql.NullTime{Valid: true}}},
			expectedFields:    map[string]interface{}{"contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Valid: true}}},
			wantErr:           false,
		},
		{
			name:              "[2 text update check] id:1 (contacted_by => something something): success",
			id:                1,
			communicationsLog: domain.CommunicationsLog{ContactBy: domain.NewNullString("something something")},
			expectedFields:    map[string]interface{}{"contacted_by": domain.NewNullString("something something")},
			wantErr:           false,
		},
		{
			name:              "[2 idempotency check] id:1 (contacted_by => something something): success",
			id:                1,
			communicationsLog: domain.CommunicationsLog{ContactBy: domain.NewNullString("something something")},
			expectedFields:    map[string]interface{}{"contacted_by": domain.NewNullString("something something")},
			wantErr:           false,
		},
		{
			name:              "[2 cleanup \\ reset] id:1 (contacted_by => 'empty'): success",
			id:                1,
			communicationsLog: domain.CommunicationsLog{ContactBy: domain.NewNullString("empty")},
			expectedFields:    map[string]interface{}{"contacted_by": domain.NewNullString("empty")},
			wantErr:           false,
		},
		{
			name:              "[3 check invalid id] id:0 (contacted_by => No): err no rows",
			id:                0,
			communicationsLog: domain.CommunicationsLog{ContactBy: domain.NewNullString("No")},
			expectedFields:    map[string]interface{}{"contacted_by": nil},
			wantErr:           true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := communicationsLogClient.Update(tc.id, tc.communicationsLog, fieldNames)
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
				ValidateQueryResponse[domain.CommunicationsLog](got, tc.expectedFields, t)
			}
		})
	}
}

func TestCommunicationsLogClient_Create(t *testing.T) {
	communicationsLogClient := db.NewCommunicationsLogClient(testMgr.dbClient)

	tests := []struct {
		name              string
		communicationsLog domain.CommunicationsLog
		wantErr           bool
	}{
		{
			name:              "Subject 1 - communicationsLog entry (valid - default\\blank)",
			communicationsLog: domain.CommunicationsLog{SubjectID: 1, ProtocolID: 1},
			wantErr:           false,
		},
		{
			name:              "New - Date -> testDate",
			communicationsLog: domain.CommunicationsLog{SubjectID: 1, ProtocolID: 2, ContactDateTime: domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:           false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_communications_log"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := communicationsLogClient.Create(tc.communicationsLog)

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
			if err := communicationsLogClient.DeleteByID(got.ID); err != nil {
				t.Errorf("TestCommunicationsLogClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
