package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectRegistryClient_ReadBySubjectID(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)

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
			name: "GET id 7",
			id:   7,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := client.ReadBySubjectID(tc.id)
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

func TestSubjectRegistryClient_ReadMriFormByID(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)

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
			name: "GET id 7",
			id:   7,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := client.ReadMriFormByID(tc.id)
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

func TestSubjectRegistryClient_Update(t *testing.T) {
	subjectRegistryClient := db.NewSubjectRegistryClient(testMgr.dbClient)

	tests := []struct {
		name            string
		id              int64
		subjectRegistry domain.SubjectRegistry
		expectedFields  map[string]interface{}
		wantErr         bool
	}{
		{
			name:            "[1 bool update check] id:1 (consents_homebound => true): success",
			id:              1,
			subjectRegistry: domain.SubjectRegistry{ConsentHomebound: domain.NewNullBool(true)},
			expectedFields:  map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			wantErr:         false,
		},
		{
			name:            "[1 idempotency check] id:1 (consents_homebound => true): success",
			id:              1,
			subjectRegistry: domain.SubjectRegistry{ConsentHomebound: domain.NewNullBool(true)},
			expectedFields:  map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			wantErr:         false,
		},
		{
			name:            "[1 cleanup \\ reset] id:1 (consents_homebound => false): success",
			id:              1,
			subjectRegistry: domain.SubjectRegistry{ConsentHomebound: domain.NewNullBool(false)},
			expectedFields:  map[string]interface{}{"consents_homebound": domain.NewNullBool(false)},
			wantErr:         false,
		},
		{
			name:            "[2 text update check] id:1 (ucsd_mrn => some id): success",
			id:              1,
			subjectRegistry: domain.SubjectRegistry{UCSDMRN: domain.NewNullString("some id")},
			expectedFields:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			wantErr:         false,
		},
		{
			name:            "[2 idempotency check] id:1 (ucsd_mrn => some id): success",
			id:              1,
			subjectRegistry: domain.SubjectRegistry{UCSDMRN: domain.NewNullString("some id")},
			expectedFields:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			wantErr:         false,
		},
		{
			name:            "[2 cleanup \\ reset] id:1 (ucsd_mrn => ''): success",
			id:              1,
			subjectRegistry: domain.SubjectRegistry{UCSDMRN: domain.NewNullString("")},
			expectedFields:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("")},
			wantErr:         false,
		},
		{
			name:            "[3 date update check] id:1 (dod => TestDate): success",
			id:              1,
			subjectRegistry: domain.SubjectRegistry{DOD: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[3 idempotency check] id:1 (dod => TestDate): success",
			id:              1,
			subjectRegistry: domain.SubjectRegistry{DOD: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[3 cleanup \\ reset] id:1 (dod => Null): success",
			id:              1,
			subjectRegistry: domain.SubjectRegistry{DOD: domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expectedFields:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[4 enrollment_date trigger set] id:7026 (subject_referred_status_combo => 'ENROLLED\\CONSENTED')",
			id:              7026,
			subjectRegistry: domain.SubjectRegistry{Status: domain.NewNullString("ENROLLED/CONSENTED")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[4 enrollment_date persistence] id:7026 (subject_referred_status_combo => 'NA')",
			id:              7026,
			subjectRegistry: domain.SubjectRegistry{Status: domain.NewNullString("NA")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("NA"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[4 enrollment_date persistence 2] id:7026 (subject_referred_status_combo => 'ENROLLED\\CONSENTED')",
			id:              7026,
			subjectRegistry: domain.SubjectRegistry{Status: domain.NewNullString("ENROLLED/CONSENTED")},
			expectedFields:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[5 exclude_all_date trigger set] id:4 (exclude_all_protocols => True)",
			id:              4,
			subjectRegistry: domain.SubjectRegistry{ExcludeAll: domain.NewNullBool(true)},
			expectedFields:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true), "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[5 exclude_all_date persistence] id:4 (exclude_all_protocols => False)",
			id:              4,
			subjectRegistry: domain.SubjectRegistry{ExcludeAll: domain.NewNullBool(false)},
			expectedFields:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(false), "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[5 exclude_all_date persistence 2] id:4 (exclude_all_protocols => True)",
			id:              4,
			subjectRegistry: domain.SubjectRegistry{ExcludeAll: domain.NewNullBool(true)},
			expectedFields:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true), "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[6 check invalid id] id:0 (consents_homebound: true): err no rows",
			id:              0,
			subjectRegistry: domain.SubjectRegistry{ConsentHomebound: domain.NewNullBool(true)},
			expectedFields:  map[string]interface{}{"consents_homebound": domain.NullBool{}},
			wantErr:         true,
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

			got, err := subjectRegistryClient.Update(tc.id, tc.subjectRegistry, fieldNames)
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
				ValidateQueryResponse[domain.SubjectRegistry](got, tc.expectedFields, t)
			}
		})
	}
}

func TestSubjectRegistryClient_UpdateMriForm(t *testing.T) {
	subjectRegistryClient := db.NewSubjectRegistryClient(testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		mriForm        domain.MriScreeningForm
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 string update check] id:1 (mri_contraindicat_pacemaker => Yes): success",
			id:             1,
			mriForm:        domain.MriScreeningForm{Pacemaker: domain.NewNullString("Yes")},
			expectedFields: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes")},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (mri_contraindicat_pacemaker => Yes): success",
			id:             1,
			mriForm:        domain.MriScreeningForm{Pacemaker: domain.NewNullString("Yes")},
			expectedFields: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes")},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (mri_contraindicat_pacemaker => No): success",
			id:             1,
			mriForm:        domain.MriScreeningForm{Pacemaker: domain.NewNullString("No")},
			expectedFields: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("No")},
			wantErr:        false,
		},
		{
			name:           "[2 check invalid id] id:0 (mri_contraindicat_pacemaker: Yes): err no rows",
			id:             0,
			mriForm:        domain.MriScreeningForm{Pacemaker: domain.NewNullString("Yes")},
			expectedFields: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NullString{}},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := subjectRegistryClient.UpdateMriForm(tc.id, tc.mriForm, fieldNames)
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
				ValidateQueryResponse[domain.MriScreeningForm](got, tc.expectedFields, t)
			}
		})
	}
}

func TestSubjectRegistryClient_Create(t *testing.T) {
	subjectRegistryClient := db.NewSubjectRegistryClient(testMgr.dbClient)

	tests := []struct {
		name            string
		subjectRegistry domain.SubjectRegistry
		wantErr         bool
	}{
		{
			name:            "New - ExcludeAll -> true",
			subjectRegistry: domain.SubjectRegistry{ExcludeAll: domain.NewNullBool(true)},
			wantErr:         false,
		},
		{
			name:            "New - SubjectReferredStatus -> ENROLLED\\CONSENTED",
			subjectRegistry: domain.SubjectRegistry{Status: domain.NewNullString("ENROLLED/CONSENTED")},
			wantErr:         false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// first create an unbinded entry in tbl_subject
			subjectClient := db.NewSubjectClient(testMgr.dbClient)
			subjID, err := subjectClient.Create(domain.Subject{
				FirstName: "SubjectRegistryClientCreate",
				LastName:  "Test",
			})
			if err != nil {
				t.Fatalf("%s", err)
			}
			defer subjectClient.DeleteByID(subjID)

			// get the expected id from the table to be inserted into
			var expectedId int64
			tblName, err := findInsertTable[domain.SubjectRegistry](tc.subjectRegistry)
			if err != nil {
				t.Fatalf("%s", err)
			}
			if err := getNextID(&expectedId, tblName); err != nil {
				t.Fatalf("getNextID: %s", err)
			}

			// set SubjectID to properly test Creation in tbl_recruitment / tbl_subject_referred
			tc.subjectRegistry.ID = subjID
			got, err := subjectRegistryClient.Create(tc.subjectRegistry)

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
			if err := testMgr.dbClient.DeleteByID(expectedId, tblName); err != nil {
				t.Errorf("TestSubjectRegistryClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}
