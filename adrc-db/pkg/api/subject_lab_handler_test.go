package api_test

import (
	"net/http/httptest"
	"strconv"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectLabMriHandler_Get(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabMri](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabMri](client, testMgr.v)

	tests := []struct {
		name       string
		subject_id int64
		payload    map[string]interface{}
		expected   map[string]interface{}
		wantErr    bool
	}{
		{
			name:       "GET by subject_id 1",
			subject_id: 1,
			expected:   map[string]interface{}{"subject_id": int64(1)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 27",
			subject_id: 27,
			expected:   map[string]interface{}{"subject_id": int64(27)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 39",
			subject_id: 39,
			expected:   map[string]interface{}{"subject_id": int64(39)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 139",
			subject_id: 139,
			expected:   map[string]interface{}{"subject_id": int64(139)},
			wantErr:    false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(int(tc.subject_id)),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabMriRoute, "GET", nil, params, t)

			// Execute request
			handler.GetSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.SubjectLabMri](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabLpHandler_Get(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabLp](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabLp](client, testMgr.v)

	tests := []struct {
		name       string
		subject_id int64
		payload    map[string]interface{}
		expected   map[string]interface{}
		wantErr    bool
	}{
		{
			name:       "GET by subject_id 1",
			subject_id: 1,
			expected:   map[string]interface{}{"subject_id": int64(1)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 39",
			subject_id: 39,
			expected:   map[string]interface{}{"subject_id": int64(39)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 624",
			subject_id: 624,
			expected:   map[string]interface{}{"subject_id": int64(624)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 825",
			subject_id: 825,
			expected:   map[string]interface{}{"subject_id": int64(825)},
			wantErr:    false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(int(tc.subject_id)),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabLpRoute, "GET", nil, params, t)

			// Execute request
			handler.GetSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.SubjectLabLp](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabPetHandler_Get(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabPet](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabPet](client, testMgr.v)

	tests := []struct {
		name       string
		subject_id int64
		payload    map[string]interface{}
		expected   map[string]interface{}
		wantErr    bool
	}{
		{
			name:       "GET by subject_id 1",
			subject_id: 1,
			expected:   map[string]interface{}{"subject_id": int64(1)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 624",
			subject_id: 624,
			expected:   map[string]interface{}{"subject_id": int64(624)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 5053",
			subject_id: 5053,
			expected:   map[string]interface{}{"subject_id": int64(5053)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 7050",
			subject_id: 7050,
			expected:   map[string]interface{}{"subject_id": int64(7050)},
			wantErr:    false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(int(tc.subject_id)),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabPetRoute, "GET", nil, params, t)

			// Execute request
			handler.GetSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.SubjectLabPet](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabPwvHandler_Get(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabPwv](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabPwv](client, testMgr.v)

	tests := []struct {
		name       string
		subject_id int64
		payload    map[string]interface{}
		expected   map[string]interface{}
		wantErr    bool
	}{
		{
			name:       "GET by subject_id 1",
			subject_id: 1,
			expected:   map[string]interface{}{"subject_id": int64(1)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 624",
			subject_id: 624,
			expected:   map[string]interface{}{"subject_id": int64(624)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 761",
			subject_id: 761,
			expected:   map[string]interface{}{"subject_id": int64(761)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 1121",
			subject_id: 1121,
			expected:   map[string]interface{}{"subject_id": int64(1121)},
			wantErr:    false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(int(tc.subject_id)),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabPwvRoute, "GET", nil, params, t)

			// Execute request
			handler.GetSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.SubjectLabPwv](res, tc.expected, tc.wantErr, t)
		})
	}
}
