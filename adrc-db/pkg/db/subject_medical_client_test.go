package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectMedicalClient_ReadBySubjectID(t *testing.T) {
	subjectmedicalClient := db.NewSubjectMedicalClient(testMgr.dbClient)
	maxSubjectID, err := subjectmedicalClient.GetMaxSubjectID()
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
			name: "GET id 41",
			id:   41,
		},
		{
			name: "GET (MAX(subject_id))",
			id:   maxSubjectID,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectmedicalClient.ReadBySubjectID(tc.id)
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

func TestSubjectMedicalClient_Update(t *testing.T) {
	subjectmedicalClient := db.NewSubjectMedicalClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		subjectMedical domain.SubjectMedical
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 select-one update check] id:1 (ms_stroke => No): success",
			id:             1,
			subjectMedical: domain.SubjectMedical{Stroke: domain.NewNullString("No")},
			expectedFields: map[string]interface{}{"ms_stroke": domain.NewNullString("No")},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (ms_stroke => No): success",
			id:             1,
			subjectMedical: domain.SubjectMedical{Stroke: domain.NewNullString("No")},
			expectedFields: map[string]interface{}{"ms_stroke": domain.NewNullString("No")},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (ms_stroke => Unknown): success",
			id:             1,
			subjectMedical: domain.SubjectMedical{Stroke: domain.NewNullString("Unknown")},
			expectedFields: map[string]interface{}{"ms_stroke": domain.NewNullString("Unknown")},
			wantErr:        false,
		},
		{
			name:           "[2 text update check] id:1 (ms_stroke_memo => something something): success",
			id:             1,
			subjectMedical: domain.SubjectMedical{StrokeMemo: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"ms_stroke_memo": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:1 (ms_stroke_memo => something something): success",
			id:             1,
			subjectMedical: domain.SubjectMedical{StrokeMemo: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"ms_stroke_memo": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:1 (ms_stroke_memo => ''): success",
			id:             1,
			subjectMedical: domain.SubjectMedical{StrokeMemo: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"ms_stroke_memo": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[3 text update check] id:1 (demographic_procedure_agree_lumbar_puncture_con => something something): success",
			id:             1,
			subjectMedical: domain.SubjectMedical{LumbarCon: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"demographic_procedure_agree_lumbar_puncture_con": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[3 idempotency check] id:1 (demographic_procedure_agree_lumbar_puncture_con => something something): success",
			id:             1,
			subjectMedical: domain.SubjectMedical{LumbarCon: domain.NewNullString("something something")},
			expectedFields: map[string]interface{}{"demographic_procedure_agree_lumbar_puncture_con": domain.NewNullString("something something")},
			wantErr:        false,
		},
		{
			name:           "[3 cleanup \\ reset] id:1 (demographic_procedure_agree_lumbar_puncture_con => ''): success",
			id:             1,
			subjectMedical: domain.SubjectMedical{LumbarCon: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"demographic_procedure_agree_lumbar_puncture_con": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[5 check invalid id] id:0 (ms_stroke => No): err no rows",
			id:             0,
			subjectMedical: domain.SubjectMedical{Stroke: domain.NewNullString("No")},
			expectedFields: map[string]interface{}{"ms_stroke": nil},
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

			got, err := subjectmedicalClient.Update(tc.id, tc.subjectMedical, fieldNames)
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
				ValidateQueryResponse[domain.SubjectMedical](got, tc.expectedFields, t)
			}
		})
	}
}

func TestSubjectMedicalClient_Create(t *testing.T) {
	subjectmedicalClient := db.NewSubjectMedicalClient(testMgr.dbClient)

	tests := []struct {
		name           string
		subjectmedical domain.SubjectMedical
		wantErr        bool
	}{
		{
			name:           "Empty subjectmedical entry (invalid - no subject_id)",
			subjectmedical: domain.SubjectMedical{},
			wantErr:        true,
		},
		{
			name:           "Subject 5 - subjectmedical entry (valid - default\\blank)",
			subjectmedical: domain.SubjectMedical{SubjectID: 5},
			wantErr:        false,
		},
		{
			name:           "Subject 4 - multitable insert (demographic_procedure_agree_lumbar_puncture_con => 'something')",
			subjectmedical: domain.SubjectMedical{SubjectID: 4, LumbarCon: domain.NewNullString("something")},
			wantErr:        false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_screen"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := subjectmedicalClient.Create(tc.subjectmedical)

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
			if err := subjectmedicalClient.DeleteByID(got); err != nil {
				t.Errorf("TestSubjectMedicalClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
