package api_test

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedSubjectRegistryBody(client domain.SubjectRegistryAccessor, id int64, t *testing.T) string {
	registry, err := client.ReadBySubjectID(id)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetSubjectRegistryRenderer(registry))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestSubjectRegistryHandler_GetSubjectRegistry(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedSubjectRegistryBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedSubjectRegistryBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedSubjectRegistryBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedSubjectRegistryBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectRegistry(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectRegistryHandler_PatchSubjectRegistry(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 bool update check] id:1 (consents_homebound => true): success",
			id:       1,
			payload:  map[string]interface{}{"consents_homebound": true},
			expected: map[string]interface{}{"consents_homebound": true},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (consents_homebound => true): success",
			id:       1,
			payload:  map[string]interface{}{"consents_homebound": true},
			expected: map[string]interface{}{"consents_homebound": true},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (consents_homebound => false): success",
			id:       1,
			payload:  map[string]interface{}{"consents_homebound": false},
			expected: map[string]interface{}{"consents_homebound": false},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (ucsd_mrn => some id): success",
			id:       1,
			payload:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			expected: map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (ucsd_mrn => some id): success",
			id:       1,
			payload:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			expected: map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (ucsd_mrn => ''): success",
			id:       1,
			payload:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("")},
			expected: map[string]interface{}{"ucsd_mrn": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 date update check] id:1 (dod => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (dod => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (dod => Null): success",
			id:       1,
			payload:  map[string]interface{}{"dod": domain.NullDate{}},
			expected: map[string]interface{}{"dod": domain.NullDate{}},
			wantErr:  false,
		},
		{
			name:     "[4 check invalid id] id:0 (consents_homebound => true): err no rows",
			id:       0,
			payload:  map[string]interface{}{"consents_homebound": true},
			expected: map[string]interface{}{"consents_homebound": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectRegistryRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectRegistry(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectRegistry](res, tc.expected, tc.wantErr, t)
		})
	}
}
