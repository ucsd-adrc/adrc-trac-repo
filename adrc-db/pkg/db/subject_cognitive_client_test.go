package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectCognitiveClient_ReadBySubjectID(t *testing.T) {
	t.Parallel()
	subjectCognitiveClient := db.NewSubjectCognitiveClient(testMgr.dbClient)

	tests := []struct {
		name 	string
		id  int64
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
			got, err := subjectCognitiveClient.ReadByID(tc.id)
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

func TestSubjectCognitiveClient_ReadAll(t *testing.T) {
	t.Parallel()
	subjectCognitiveClient := db.NewSubjectCognitiveClient(testMgr.dbClient)

	subjectCogs, err := subjectCognitiveClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	t.Logf("query sucessful, received subjectCognitive count: %d", len(subjectCogs))

	_, err = json.MarshalIndent(subjectCogs, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query sucessful, received: %s", jsonResult)

}

func TestSubjectCognitiveClient_Update(t *testing.T) {
	subjectCognitiveClient := db.NewSubjectCognitiveClient(testMgr.dbClient)

	tests := []struct {
		name           		string
		id             		int64
		subjectCognitive 	domain.SubjectCognitive
		expectedFields 		map[string]interface{}
		wantErr        		bool
	}{
		{
			name:           "[1 select-one update check] id:1 (drs_comment => No): success",
			id:             1,
			subjectCognitive: domain.SubjectCognitive{Drs_comment: domain.NewNullString("something")},
			expectedFields: map[string]interface{}{"drs_comment": domain.NewNullString("something")},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (drs_comment => No): success",
			id:             1,
			subjectCognitive: domain.SubjectCognitive{Drs_comment: domain.NewNullString("something")},
			expectedFields: map[string]interface{}{"drs_comment": domain.NewNullString("something")},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (drs_comment => Unknown): success",
			id:             1,
			subjectCognitive: domain.SubjectCognitive{Drs_comment: domain.NewNullString("unknown")},
			expectedFields: map[string]interface{}{"drs_comment": domain.NewNullString("unknown")},
			wantErr:        false,
		},
		{
			name:           "[2 text update check] id:1 (ms_brainscan => something something): success",
			id:             1,
			subjectCognitive: domain.SubjectCognitive{Ms_brainscan: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"ms_brainscan": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:1 (ms_brainscan => something something): success",
			id:             1,
			subjectCognitive: domain.SubjectCognitive{Ms_brainscan: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"ms_brainscan": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:1 (ms_brainscan => ''): success",
			id:             1,
			subjectCognitive: domain.SubjectCognitive{Ms_brainscan: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"ms_brainscan": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[3 text update check] id:1 (contact_dx => something something): success",
			id:             1,
			subjectCognitive: domain.SubjectCognitive{Contact_dx: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"contact_dx": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[3 idempotency check] id:1 (contact_dx => something something): success",
			id:             1,
			subjectCognitive: domain.SubjectCognitive{Contact_dx: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"contact_dx": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[3 cleanup \\ reset] id:1 (contact_dx => ''): success",
			id:             1,
			subjectCognitive: domain.SubjectCognitive{Contact_dx: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"contact_dx": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[5 check invalid id] id:0 (contact_dx => No): err no rows",
			id:             0,
			subjectCognitive: domain.SubjectCognitive{Contact_dx: domain.NewNullString("No")},
			expectedFields: map[string]interface{}{"contact_dx": nil},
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

			got, err := subjectCognitiveClient.Update(tc.id, tc.subjectCognitive, fieldNames)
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
				ValidateQueryResponse[domain.SubjectCognitive](got, tc.expectedFields, t)
			}
		})
	}
}

func TestSubjectCognitiveClient_Create(t *testing.T) {
	subjectCognitiveClient := db.NewSubjectCognitiveClient(testMgr.dbClient)

	tests := []struct {
		name           		string
		subjectCognitive 	domain.SubjectCognitive
		wantErr        		bool
	}{
		{
			name:           	"Empty subjectmedical entry (invalid - no subject_id)",
			subjectCognitive: 	domain.SubjectCognitive{},
			wantErr:        	true,
		},
		{
			name:           	"Subject 101 - subjectcognitive entry (valid - default\\blank)",
			subjectCognitive: 	domain.SubjectCognitive{Subject_id: 101},
			wantErr:        	false,
		},
		{
			name: 				"Subject 500 - multi table insert (contact_dx -> 'asdf', mmse_comment -> 'comment')",
			subjectCognitive:	domain.SubjectCognitive{Subject_id: 500, Contact_dx: domain.NewNullString("asdf"), Mmse_comment: domain.NewNullString("comment")},
			wantErr: 			false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_screen"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := subjectCognitiveClient.Create(tc.subjectCognitive)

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
			if err := subjectCognitiveClient.DeleteByID(got); err != nil {
				t.Errorf("TestSubjectMedicalClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}

// Add tests for DeleteByID
