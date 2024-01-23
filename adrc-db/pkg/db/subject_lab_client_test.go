package db_test

import (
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
			name:           "GET by subject_id 13",
			subject_id:     13,
			expectedFields: map[string]interface{}{"subject_id": int64(13)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 1345",
			subject_id:     1345,
			expectedFields: map[string]interface{}{"subject_id": int64(1345)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 2 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
		},
		{
			name:           "GET by subject_id 0 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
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
			name:           "GET by subject_id 13",
			subject_id:     13,
			expectedFields: map[string]interface{}{"subject_id": int64(13)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 1345",
			subject_id:     1345,
			expectedFields: map[string]interface{}{"subject_id": int64(1345)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 2 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
		},
		{
			name:           "GET by subject_id 0 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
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
			name:           "GET by subject_id 13",
			subject_id:     13,
			expectedFields: map[string]interface{}{"subject_id": int64(13)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 1345",
			subject_id:     1345,
			expectedFields: map[string]interface{}{"subject_id": int64(1345)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 2 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
		},
		{
			name:           "GET by subject_id 0 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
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
			name:           "GET by subject_id 13",
			subject_id:     13,
			expectedFields: map[string]interface{}{"subject_id": int64(13)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 1345",
			subject_id:     1345,
			expectedFields: map[string]interface{}{"subject_id": int64(1345)},
			wantErr:        false,
		},
		{
			name:           "GET by subject_id 2 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
		},
		{
			name:           "GET by subject_id 0 (non-exist)",
			subject_id:     0,
			expectedFields: map[string]interface{}{"subject_id": int64(0)},
			wantErr:        true,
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
