package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestScoreBblClient_ReadBySubjectID(t *testing.T) {
	scoreBblClient := db.NewScoreBblClient(testMgr.dbClient)

	tests := []struct {
		name string
		id   int64
	}{
		{
			name: "GET subject_id 100",
			id:   100,
		},
		{
			name: "GET subject_id 2",
			id:   2,
		},
		{
			name: "GET subject_id 1000",
			id:   1000,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := scoreBblClient.ReadBySubjectID(tc.id)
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

func TestScoreBblClient_Create(t *testing.T) {
	scoreBblClient := db.NewScoreBblClient(testMgr.dbClient)

	tests := []struct {
		name     string
		scoreBbl domain.ScoreBbl
		wantErr  bool
	}{
		{
			name:     "Subject 1 - valid empty entry",
			scoreBbl: domain.ScoreBbl{Subject_id: 1},
			wantErr:  false,
		},
		{
			name:     "Subject 2 - scoreBbl entry (cog_comment -> 'comment')",
			scoreBbl: domain.ScoreBbl{Subject_id: 2, Cog_comment: domain.NewNullString("comment")},
			wantErr:  false,
		},
		{
			name:     "Invalid - no subject id given",
			scoreBbl: domain.ScoreBbl{},
			wantErr:  true,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_visits"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := scoreBblClient.Create(tc.scoreBbl)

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
			if err := scoreBblClient.Delete(got.ID); err != nil {
				t.Errorf("TestScoreBblClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}

func TestScoreBblClient_Update(t *testing.T) {
	scoreBblClient := db.NewScoreBblClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		scoreBbl       domain.ScoreBbl
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 select-one update check] id:799 (yr_in_study => 5): success",
			id:             799,
			scoreBbl:       domain.ScoreBbl{Yr_in_study: domain.NewNullInt64(5)},
			expectedFields: map[string]interface{}{"yr_in_study": domain.NewNullInt64(5)},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:799 (yr_in_study => 5): success",
			id:             799,
			scoreBbl:       domain.ScoreBbl{Yr_in_study: domain.NewNullInt64(5)},
			expectedFields: map[string]interface{}{"yr_in_study": domain.NewNullInt64(5)},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:799 (yr_in_study => 1): success",
			id:             799,
			scoreBbl:       domain.ScoreBbl{Yr_in_study: domain.NewNullInt64(1)},
			expectedFields: map[string]interface{}{"yr_in_study": domain.NewNullInt64(1)},
			wantErr:        false,
		},
		{
			name:           "[2 text update check] id:799 (cog_comment => something something): success",
			id:             799,
			scoreBbl:       domain.ScoreBbl{Cog_comment: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"cog_comment": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:799 (cog_comment => something something): success",
			id:             799,
			scoreBbl:       domain.ScoreBbl{Cog_comment: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"cog_comment": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:799 (cog_comment => ''): success",
			id:             799,
			scoreBbl:       domain.ScoreBbl{Cog_comment: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"cog_comment": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[3 float64 update check] id:799 (cdr_glob => 5.4): success",
			id:             799,
			scoreBbl:       domain.ScoreBbl{Cdr_glob: domain.NewNullFloat64(5.4)},
			expectedFields: map[string]interface{}{"cdr_glob": domain.NewNullFloat64(5.4)},
			wantErr:        false,
		},
		{
			name:           "[3 idempotency check] id:799 (cdr_glob => 5.4): success",
			id:             799,
			scoreBbl:       domain.ScoreBbl{Cdr_glob: domain.NewNullFloat64(5.4)},
			expectedFields: map[string]interface{}{"cdr_glob": domain.NewNullFloat64(5.4)},
			wantErr:        false,
		},
		{
			name:           "[3 cleanup \\ reset] id:799 (cdr_glob => 1): success",
			id:             799,
			scoreBbl:       domain.ScoreBbl{Cdr_glob: domain.NewNullFloat64(1)},
			expectedFields: map[string]interface{}{"cdr_glob": domain.NewNullFloat64(1)},
			wantErr:        false,
		},
		{
			name:           "[5 check invalid id] id:1 (yr_in_stidy => 7): err no rows",
			id:             1,
			scoreBbl:       domain.ScoreBbl{Yr_in_study: domain.NewNullInt64(7)},
			expectedFields: map[string]interface{}{"yr_in_study": nil},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := scoreBblClient.Update(tc.id, tc.scoreBbl, fieldNames)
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
				ValidateQueryResponse[domain.ScoreBbl](got, tc.expectedFields, t)
			}
		})
	}
}
