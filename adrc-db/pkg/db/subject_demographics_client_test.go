package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectDemographicsClient_ReadByID(t *testing.T) {
	subjectDemographicsClient := db.NewSubjectDemographicsClient(testMgr.dbClient)
	maxID, err := subjectDemographicsClient.GetMaxID()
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
			name: "GET id 2",
			id:   2,
		},
		{
			name: "GET id 0",
			id:   0,
		},
		{
			name: "GET (MAX(id))",
			id:   maxID,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectDemographicsClient.ReadByID(tc.id)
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

func TestSubjectDemographicsClient_Update(t *testing.T) {
	subjectDemographicsClient := db.NewSubjectDemographicsClient(testMgr.dbClient)

	tests := []struct {
		name                string
		id                  int64
		subjectDemographics domain.SubjectDemographics
		expectedFields      map[string]interface{}
		wantErr             bool
	}{
		{
			name:                "[1 select-one update check] id:1 (hispanic => Yes): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{Hispanic: domain.NewNullString("Yes")},
			expectedFields:      map[string]interface{}{"hispanic": domain.NewNullString("Yes")},
			wantErr:             false,
		},
		{
			name:                "[1 idempotency check] id:1 (hispanic => Yes): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{Hispanic: domain.NewNullString("Yes")},
			expectedFields:      map[string]interface{}{"hispanic": domain.NewNullString("Yes")},
			wantErr:             false,
		},
		{
			name:                "[1 cleanup \\ reset] id:1 (hispanic => No): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{Hispanic: domain.NewNullString("No")},
			expectedFields:      map[string]interface{}{"hispanic": domain.NewNullString("No")},
			wantErr:             false,
		},
		{
			name:                "[2 text update check] id:1 (education_highest => Some college): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{EducationHighest: domain.NewNullString("Some college")},
			expectedFields:      map[string]interface{}{"education_highest": domain.NewNullString("Some college")},
			wantErr:             false,
		},
		{
			name:                "[2 idempotency check] id:1 (education_highest => Some college): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{EducationHighest: domain.NewNullString("Some college")},
			expectedFields:      map[string]interface{}{"education_highest": domain.NewNullString("Some college")},
			wantErr:             false,
		},
		{
			name:                "[2 cleanup \\ reset] id:1 (education_highest => ''): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{EducationHighest: domain.NewNullString("")},
			expectedFields:      map[string]interface{}{"education_highest": domain.NewNullString("")},
			wantErr:             false,
		},
		{
			name:                "[3 date update check] id:1 (dob => testDate): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{DateOfBirth: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:      map[string]interface{}{"dob": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:             false,
		},
		{
			name:                "[3 idempotency check] id:1 (dob => comment on education): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{DateOfBirth: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:      map[string]interface{}{"dob": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:             false,
		},
		{
			name:                "[3 cleanup \\ reset] id:1 (dob => ''): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{DateOfBirth: domain.NullDate{}},
			expectedFields:      map[string]interface{}{"dob": domain.NullDate{}},
			wantErr:             false,
		},
		{
			name:                "[4 check invalid id] id:0 (hispanic => No): err no rows",
			id:                  0,
			subjectDemographics: domain.SubjectDemographics{Hispanic: domain.NewNullString("No")},
			expectedFields:      map[string]interface{}{"hispanic": nil},
			wantErr:             true,
		},
		{
			name:                "[6 string array check] id:1 (demographic_race => ['white', 'Blue']): err",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{Race: domain.NewNullStringArr([]string{"White", "Blue"})},
			expectedFields:      map[string]interface{}{"demographic_race": domain.NewNullStringArr([]string{"White", "Blue"})},
			wantErr:             false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := subjectDemographicsClient.Update(tc.id, tc.subjectDemographics, fieldNames)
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
				ValidateQueryResponse[domain.SubjectDemographics](got, tc.expectedFields, t)
			}
		})
	}
}

func TestSubjectDemographicsClient_Create(t *testing.T) {
	subjectDemographicsClient := db.NewSubjectDemographicsClient(testMgr.dbClient)

	tests := []struct {
		name                string
		subjectDemographics domain.SubjectDemographics
		wantErr             bool
	}{
		{
			name:                "Subject 1 - subjectDemographics entry (valid - default\\blank)",
			subjectDemographics: domain.SubjectDemographics{Occupation: domain.NewNullString("some occupation"), FirstName: "John", LastName: "Doe"},
			wantErr:             false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := subjectDemographicsClient.Create(tc.subjectDemographics)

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
			if err := subjectDemographicsClient.DeleteByID(got); err != nil {
				t.Errorf("TestSubjectDemographicsClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
