package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestContactsClient_ReadBySubjectID(t *testing.T) {
	contactsClient := db.NewContactsClient(testMgr.dbClient)
	maxID, err := contactsClient.GetMaxID()
	if err != nil {
		t.Fatalf("GetMaxID failure: %s", err)
	}

	tests := []struct {
		name string
		id   int64
	}{
		{
			name: "GET id 1",
			id:   1,
		},
		{
			name: "GET id 4",
			id:   4,
		},
		{
			name: "GET id 3",
			id:   3,
		},
		{
			name: "GET (MAX(id))",
			id:   maxID,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := contactsClient.ReadBySubjectID(tc.id)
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

func TestContactsClient_Update(t *testing.T) {
	contactsClient := db.NewContactsClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		contacts       domain.Contacts
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 bool update check] id:33 (live_with_subject => true): success",
			id:             33,
			contacts:       domain.Contacts{Live_with_subject: domain.NewNullBool(true)},
			expectedFields: map[string]interface{}{"live_with_subject": domain.NewNullBool(true)},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:33 (live_with_subject => true): success",
			id:             33,
			contacts:       domain.Contacts{Live_with_subject: domain.NewNullBool(true)},
			expectedFields: map[string]interface{}{"live_with_subject": domain.NewNullBool(true)},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:33 (live_with_subject => false): success",
			id:             33,
			contacts:       domain.Contacts{Live_with_subject: domain.NewNullBool(false)},
			expectedFields: map[string]interface{}{"live_with_subject": domain.NewNullBool(false)},
			wantErr:        false,
		},
		{
			name:           "[2 text update check] id:33 (relationship_with_subject => something something): success",
			id:             33,
			contacts:       domain.Contacts{Relationship_with_subject: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"relationship_with_subject": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:33 (relationship_with_subject => something something): success",
			id:             33,
			contacts:       domain.Contacts{Relationship_with_subject: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"relationship_with_subject": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:33 (relationship_with_subject => ''): success",
			id:             33,
			contacts:       domain.Contacts{Relationship_with_subject: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"relationship_with_subject": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[3 check invalid id] id:0 (live_with_subject => true): err no rows",
			id:             0,
			contacts:       domain.Contacts{Live_with_subject: domain.NewNullBool(true)},
			expectedFields: map[string]interface{}{"live_with_subject": nil},
			wantErr:        true,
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

			got, err := contactsClient.Update(tc.id, tc.contacts, fieldNames)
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
				ValidateQueryResponse[domain.Contacts](got, tc.expectedFields, t)
			}
		})
	}
}

func TestContactsClient_Create(t *testing.T) {
	contactsClient := db.NewContactsClient(testMgr.dbClient)

	tests := []struct {
		name     string
		contacts domain.Contacts
		wantErr  bool
	}{
		{
			name:     "Empty contacts entry (invalid - no subject_id)",
			contacts: domain.Contacts{},
			wantErr:  true,
		},
		{
			name:     "Subject 1 - contacts entry (valid - default\\blank)",
			contacts: domain.Contacts{SubjectID: 1, First_name: domain.NewNullString("Jim"), Last_name: domain.NewNullString("Bo"), Email_primary: domain.NewNullString("Jim@gmail.com")},
			wantErr:  false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_contacts"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := contactsClient.Create(tc.contacts)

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
			if err := contactsClient.DeleteByID(got.ID); err != nil {
				t.Errorf("TestContactsClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
