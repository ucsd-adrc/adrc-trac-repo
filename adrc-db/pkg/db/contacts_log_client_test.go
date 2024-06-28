package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestContactsLogClient_ReadByID(t *testing.T) {
	contactsLogClient := db.NewContactsLogClient(testMgr.dbClient)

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
			got, err := contactsLogClient.ReadBySubjectID(tc.id)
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

func TestContactsLogClient_Update(t *testing.T) {
	contactsLogClient := db.NewContactsLogClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		contactsLog    domain.ContactsLog
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 date update check] id:1 (date => testDate): success",
			id:             1,
			contactsLog:    domain.ContactsLog{Date: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (date => testDate): success",
			id:             1,
			contactsLog:    domain.ContactsLog{Date: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (date => Unknown): success",
			id:             1,
			contactsLog:    domain.ContactsLog{Date: domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expectedFields: map[string]interface{}{"date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[2 text update check] id:1 (username => something something): success",
			id:             1,
			contactsLog:    domain.ContactsLog{Username: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"username": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:1 (username => something something): success",
			id:             1,
			contactsLog:    domain.ContactsLog{Username: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"username": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:1 (username => 'empty'): success",
			id:             1,
			contactsLog:    domain.ContactsLog{Username: domain.NewNullString("empty")},
			expectedFields: map[string]interface{}{"username": domain.NewNullString("empty")},
			wantErr:        false,
		},
		{
			name:           "[3 check invalid id] id:0 (username => No): err no rows",
			id:             0,
			contactsLog:    domain.ContactsLog{Username: domain.NewNullString("No")},
			expectedFields: map[string]interface{}{"username": nil},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := contactsLogClient.Update(tc.id, tc.contactsLog, fieldNames)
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
				ValidateQueryResponse[domain.ContactsLog](got, tc.expectedFields, t)
			}
		})
	}
}

func TestContactsLogClient_Create(t *testing.T) {
	contactsLogClient := db.NewContactsLogClient(testMgr.dbClient)

	tests := []struct {
		name        string
		contactsLog domain.ContactsLog
		wantErr     bool
	}{
		{
			name:        "Subject 1 - contactsLog entry (valid - default\\blank)",
			contactsLog: domain.ContactsLog{SubjectID: 1},
			wantErr:     false,
		},
		{
			name:        "New - Date -> testDate",
			contactsLog: domain.ContactsLog{SubjectID: 1, Date: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:     false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_contacts"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := contactsLogClient.Create(tc.contactsLog)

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
			if err := contactsLogClient.DeleteByID(got.ID); err != nil {
				t.Errorf("TestContactsLogClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
