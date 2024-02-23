package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectLabMriClient_ReadBySubjectID(t *testing.T) {
	subjectLabMriClient := db.NewSubjectLabClient[domain.SubjectLabMri](testMgr.dbClient)

	tests := []struct {
		name           string
		subject_id     int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET by subject_id 1",
			subject_id:     1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 27",
			subject_id:     27,
			expectedFields: map[string]interface{}{"subject_id": int64(27)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 39",
			subject_id:     39,
			expectedFields: map[string]interface{}{"subject_id": int64(39)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 139",
			subject_id:     139,
			expectedFields: map[string]interface{}{"subject_id": int64(139)},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectLabMriClient.ReadBySubjectID(tc.subject_id)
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
				ValidateQueryResponse[domain.SubjectLabMri](got[0], tc.expectedFields, t)
			}
		})
	}
}
func TestSubjectLabMriClient_ReadAll(t *testing.T) {
	t.Parallel()
	subjectLabClient := db.NewSubjectLabClient[domain.SubjectLabMri](testMgr.dbClient)

	subjectLabs, err := subjectLabClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	t.Logf("query sucessful, received subjectCognitive count: %d", len(subjectLabs))

	_, err = json.MarshalIndent(subjectLabs, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query sucessful, received: %s", jsonResult)
}

func TestSubjectLabLpClient_ReadBySubjectID(t *testing.T) {
	subjectLabLpClient := db.NewSubjectLabClient[domain.SubjectLabLp](testMgr.dbClient)

	tests := []struct {
		name           string
		subject_id     int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET by subject_id 1",
			subject_id:     1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 39",
			subject_id:     39,
			expectedFields: map[string]interface{}{"subject_id": int64(39)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 624",
			subject_id:     624,
			expectedFields: map[string]interface{}{"subject_id": int64(624)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 825",
			subject_id:     825,
			expectedFields: map[string]interface{}{"subject_id": int64(825)},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectLabLpClient.ReadBySubjectID(tc.subject_id)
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
				ValidateQueryResponse[domain.SubjectLabLp](got[0], tc.expectedFields, t)
			}
		})
	}
}
func TestSubjectLabLpClient_ReadAll(t *testing.T) {
	t.Parallel()
	subjectLabClient := db.NewSubjectLabClient[domain.SubjectLabLp](testMgr.dbClient)

	subjectLabs, err := subjectLabClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	t.Logf("query sucessful, received subjectCognitive count: %d", len(subjectLabs))

	_, err = json.MarshalIndent(subjectLabs, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query sucessful, received: %s", jsonResult)
}

func TestSubjectLabPetClient_ReadBySubjectID(t *testing.T) {
	subjectLabPetClient := db.NewSubjectLabClient[domain.SubjectLabPet](testMgr.dbClient)

	tests := []struct {
		name           string
		subject_id     int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET by subject_id 1",
			subject_id:     1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 624",
			subject_id:     624,
			expectedFields: map[string]interface{}{"subject_id": int64(624)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 5053",
			subject_id:     5053,
			expectedFields: map[string]interface{}{"subject_id": int64(5053)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 7050",
			subject_id:     7050,
			expectedFields: map[string]interface{}{"subject_id": int64(7050)},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectLabPetClient.ReadBySubjectID(tc.subject_id)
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
				ValidateQueryResponse[domain.SubjectLabPet](got[0], tc.expectedFields, t)
			}
		})
	}
}
func TestSubjectLabPetClient_ReadAll(t *testing.T) {
	t.Parallel()
	subjectLabClient := db.NewSubjectLabClient[domain.SubjectLabPet](testMgr.dbClient)

	subjectLabs, err := subjectLabClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	t.Logf("query sucessful, received subjectCognitive count: %d", len(subjectLabs))

	_, err = json.MarshalIndent(subjectLabs, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query sucessful, received: %s", jsonResult)
}
func TestSubjectLabPwvClient_ReadBySubjectID(t *testing.T) {
	subjectLabPwvClient := db.NewSubjectLabClient[domain.SubjectLabPwv](testMgr.dbClient)

	tests := []struct {
		name           string
		subject_id     int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET by subject_id 1",
			subject_id:     1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 624",
			subject_id:     624,
			expectedFields: map[string]interface{}{"subject_id": int64(624)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 761",
			subject_id:     761,
			expectedFields: map[string]interface{}{"subject_id": int64(761)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 1121",
			subject_id:     1121,
			expectedFields: map[string]interface{}{"subject_id": int64(1121)},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectLabPwvClient.ReadBySubjectID(tc.subject_id)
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
				ValidateQueryResponse[domain.SubjectLabPwv](got[0], tc.expectedFields, t)
			}
		})
	}
}
func TestSubjectLabPwvClient_ReadAll(t *testing.T) {
	t.Parallel()
	subjectLabClient := db.NewSubjectLabClient[domain.SubjectLabPwv](testMgr.dbClient)

	subjectLabs, err := subjectLabClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	t.Logf("query sucessful, received subjectCognitive count: %d", len(subjectLabs))

	_, err = json.MarshalIndent(subjectLabs, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query sucessful, received: %s", jsonResult)
}

func TestSubjectLabMriClient_Update(t *testing.T) {
	subjectLabClient := db.NewSubjectLabClient[domain.SubjectLabMri](testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		subjectLab     domain.SubjectLabMri
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 select-one update check] id:1 (mri_scanner_type => 1.5): success",
			id:             1,
			subjectLab:     domain.SubjectLabMri{MriScannerType: domain.NewNullString("1.5")},
			expectedFields: map[string]interface{}{"mri_scanner_type": domain.NewNullString("1.5")},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (mri_scanner_type => 1.5): success",
			id:             1,
			subjectLab:     domain.SubjectLabMri{MriScannerType: domain.NewNullString("1.5")},
			expectedFields: map[string]interface{}{"mri_scanner_type": domain.NewNullString("1.5")},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (mri_scanner_type => 3T): success",
			id:             1,
			subjectLab:     domain.SubjectLabMri{MriScannerType: domain.NewNullString("3T")},
			expectedFields: map[string]interface{}{"mri_scanner_type": domain.NewNullString("3T")},
			wantErr:        false,
		},
		{
			name:           "[2 text update check] id:1 (mri_notes => notes on mri): success",
			id:             1,
			subjectLab:     domain.SubjectLabMri{MriNotes: domain.NewNullString("comment on education")},
			expectedFields: map[string]interface{}{"mri_notes": domain.NewNullString("comment on education")},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:1 (mri_notes => notes on mri): success",
			id:             1,
			subjectLab:     domain.SubjectLabMri{MriNotes: domain.NewNullString("comment on education")},
			expectedFields: map[string]interface{}{"mri_notes": domain.NewNullString("comment on education")},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:1 (mri_notes => ''): success",
			id:             1,
			subjectLab:     domain.SubjectLabMri{MriNotes: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"mri_notes": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[3 date update check] id:1 (mri_date_scanned => testDate): success",
			id:             1,
			subjectLab:     domain.SubjectLabMri{MriDateScanned: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"mri_date_scanned": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[3 idempotency check] id:1 (mri_date_scanned => testDate): success",
			id:             1,
			subjectLab:     domain.SubjectLabMri{MriDateScanned: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"mri_date_scanned": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[3 cleanup \\ reset] id:1 (mri_date_scanned => ''): success",
			id:             1,
			subjectLab:     domain.SubjectLabMri{MriDateScanned: domain.NullDate{}},
			expectedFields: map[string]interface{}{"mri_date_scanned": domain.NullDate{}},
			wantErr:        false,
		},
		{
			name:           "[4 check invalid id] id:0 (mri_scanner_type => 3T): err no rows",
			id:             0,
			subjectLab:     domain.SubjectLabMri{MriScannerType: domain.NewNullString("3T")},
			expectedFields: map[string]interface{}{"mri_scanner_type": nil},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := subjectLabClient.Update(tc.id, &tc.subjectLab, fieldNames)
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
				ValidateQueryResponse[domain.SubjectLabMri](got, tc.expectedFields, t)
			}
		})
	}
}

/*
func TestSubjectLabLpClient_Update(t *testing.T) {
	subjectLabClient := db.NewSubjectLabClient[domain.SubjectLabLp](testMgr.dbClient)

	tests := []struct {
		name           string
		id             int64
		subjectLab     domain.SubjectLabLp
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "[1 text update check] id:1 (lp_csfid => 123): success",
			id:             1,
			subjectLab:     domain.SubjectLabLp{LpCSFID: domain.NewNullString("123")},
			expectedFields: map[string]interface{}{"lp_csfid": domain.NewNullString("123")},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:1 (lp_csfid => 123): success",
			id:             1,
			subjectLab:     domain.SubjectLabLp{LpCSFID: domain.NewNullString("123")},
			expectedFields: map[string]interface{}{"lp_csfid": domain.NewNullString("123")},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:1 (lp_csfid => ''): success",
			id:             1,
			subjectLab:     domain.SubjectLabLp{LpCSFID: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"lp_csfid": domain.NewNullString("3T")},
			wantErr:        false,
		},
		{
			name:           "[2 date update check] id:1 (lp_date_extracted => testDate): success",
			id:             1,
			subjectLab:     domain.SubjectLabLp{LpDateExtracted: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"lp_date_extracted": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:1 (lp_date_extracted => testDate): success",
			id:             1,
			subjectLab:     domain.SubjectLabLp{LpDateExtracted: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expectedFields: map[string]interface{}{"lp_date_extracted": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:1 (lp_date_extracted => ''): success",
			id:             1,
			subjectLab:     domain.SubjectLabLp{LpDateExtracted: domain.NullDate{}},
			expectedFields: map[string]interface{}{"lp_date_extracted": domain.NullDate{}},
			wantErr:        false,
		},
		{
			name:           "[3 check invalid id] id:0 (lp_csfid => 3T): err no rows",
			id:             0,
			subjectLab:     domain.SubjectLabLp{LpCSFID: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"lp_csfid": nil},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := subjectLabClient.Update(tc.id, tc.subjectLab, fieldNames)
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
				ValidateQueryResponse[domain.SubjectLabLp](got, tc.expectedFields, t)
			}
		})
	}
}*/
