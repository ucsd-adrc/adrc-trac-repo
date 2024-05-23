package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestVisitsClient_ReadBySubjectID(t *testing.T) {
	visitsClient := db.NewVisitsClient(testMgr.dbClient)

	tests := []struct {
		name string
		id   int64
	}{
		{
			name: "GET subject_id 1",
			id:   1,
		},
		{
			name: "GET subject_id 2",
			id:   2,
		},
		{
			name: "GET subject_id 0",
			id:   0,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := visitsClient.ReadBySubjectID(tc.id)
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

func TestVisitsClient_Update(t *testing.T) {
	visitsClient := db.NewVisitsClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		visits         domain.Visits
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 date update check] id:799 (exam_date => testDate): success",
			id:             799,
			visits:         domain.Visits{Exam_date: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"exam_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:799 (exam_date => testDate): success",
			id:             799,
			visits:         domain.Visits{Exam_date: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"exam_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:799 (exam_date => ''): success",
			id:             799,
			visits:         domain.Visits{Exam_date: domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expectedFields: map[string]interface{}{"exam_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[2 text update check] id:799 (md_location => something something): success",
			id:             799,
			visits:         domain.Visits{MD_loc: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"md_location": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:799 (md_location => something something): success",
			id:             799,
			visits:         domain.Visits{MD_loc: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"md_location": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:799 (md_location => ''): success",
			id:             799,
			visits:         domain.Visits{MD_loc: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"md_location": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[3 check invalid id] id:0 (md_location => No): err no rows",
			id:             0,
			visits:         domain.Visits{MD_loc: domain.NewNullString("No")},
			expectedFields: map[string]interface{}{"md_location": nil},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := visitsClient.Update(tc.id, tc.visits, fieldNames)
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
				ValidateQueryResponse[domain.Visits](got, tc.expectedFields, t)
			}
		})
	}
}

func TestVisitsClient_Create(t *testing.T) {
	visitsClient := db.NewVisitsClient(testMgr.dbClient)

	tests := []struct {
		name    string
		visits  domain.Visits
		wantErr bool
	}{
		{
			name:    "Empty visits entry (invalid - no subject_id)",
			visits:  domain.Visits{},
			wantErr: true,
		},
		{
			name:    "Subject 1 - visits entry (valid - default\\blank)",
			visits:  domain.Visits{SubjectID: 1},
			wantErr: false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_visits"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := visitsClient.Create(tc.visits)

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
			if err := visitsClient.DeleteByID(got.ID); err != nil {
				t.Errorf("TestVisitsClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
