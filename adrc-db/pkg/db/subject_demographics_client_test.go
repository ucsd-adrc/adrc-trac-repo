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
			name:                "[1 cleanup \\ reset] id:1 (hispanic => ''): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{Hispanic: domain.NewNullString("")},
			expectedFields:      map[string]interface{}{"hispanic": domain.NewNullString("")},
			wantErr:             false,
		},
		{
			name:                "[2 text update check] id:1 (education_comment => comment on education): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{EducationComment: domain.NewNullString("comment on education")},
			expectedFields:      map[string]interface{}{"education_comment": domain.NewNullString("comment on education")},
			wantErr:             false,
		},
		{
			name:                "[2 idempotency check] id:1 (education_comment => comment on education): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{EducationComment: domain.NewNullString("comment on education")},
			expectedFields:      map[string]interface{}{"education_comment": domain.NewNullString("comment on education")},
			wantErr:             false,
		},
		{
			name:                "[2 cleanup \\ reset] id:1 (education_comment => ''): success",
			id:                  1,
			subjectDemographics: domain.SubjectDemographics{EducationComment: domain.NewNullString("")},
			expectedFields:      map[string]interface{}{"education_comment": domain.NewNullString("")},
			wantErr:             false,
		},
		{
			name:                "[3 check invalid id] id:0 (hispanic => No): err no rows",
			id:                  0,
			subjectDemographics: domain.SubjectDemographics{Hispanic: domain.NewNullString("No")},
			expectedFields:      map[string]interface{}{"hispanic": nil},
			wantErr:             true,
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
				ValidateQueryResponse[[]domain.SubjectDemographics](got, tc.expectedFields, t)
			}
		})
	}
}
