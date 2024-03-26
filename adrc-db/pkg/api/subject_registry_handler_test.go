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
			payload:  map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			expected: map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (consents_homebound => true): success",
			id:       1,
			payload:  map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			expected: map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (consents_homebound => false): success",
			id:       1,
			payload:  map[string]interface{}{"consents_homebound": domain.NewNullBool(false)},
			expected: map[string]interface{}{"consents_homebound": domain.NewNullBool(false)},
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
			payload:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expected: map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[4 enrollment_date trigger set] id:1 (subject_referred_status_combo => 'ENROLLED/CONSENTED')",
			id:       1,
			payload:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED")},
			expected: map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[4 enrollment_date persistence] id:1 (subject_referred_status_combo => 'NA')",
			id:       1,
			payload:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("NA")},
			expected: map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("NA"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[4 enrollment_date persistence 2] id:1 (subject_referred_status_combo => 'ENROLLED/CONSENTED')",
			id:       1,
			payload:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED")},
			expected: map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[5 exclude_all_date trigger set] id:1 (exclude_all_protocols => True)",
			id:       1,
			payload:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true)},
			expected: map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true), "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[5 exclude_all_date persistence] id:1 (exclude_all_protocols => False)",
			id:       1,
			payload:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(false)},
			expected: map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(false), "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[5 exclude_all_date persistence 2] id:1 (exclude_all_protocols => True)",
			id:       1,
			payload:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true)},
			expected: map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true), "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[6 check invalid id] id:0 (consents_homebound => true): err no rows",
			id:       0,
			payload:  map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			expected: map[string]interface{}{"consents_homebound": domain.NullBool{}},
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

func TestSubjectRegistryHandler_PostSubjectRegistry(t *testing.T) {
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
			name:     "[bool upload check] id:13557 (consents_homebound => true): success",
			id:       13557,
			payload:  map[string]interface{}{"consents_homebound": true, "first_name": "John", "last_name": "Doe"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:13557 (ucsd_mrn => some id): success",
			id:       13557,
			payload:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id"), "first_name": "John", "last_name": "Doe"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[date upload check] id:13557 (ucsd_mrn => some id): success",
			id:       13557,
			payload:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}, "first_name": "John", "last_name": "Doe"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		// {
		// 	name:     "[exclude_all trigger check] id:13557 (ExcludeProtocols => true): success",
		// 	id:       13557,
		// 	payload:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true), "first_name": "John", "last_name": "Doe"},
		// 	expected: map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true), "exclude_all_date": currDate},
		// 	wantErr:  false,
		// },
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectRegistryRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostSubjectRegistry(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectRegistry](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
