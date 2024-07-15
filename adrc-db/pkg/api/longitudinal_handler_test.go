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

func generateExpectedLongitudinalBody(client domain.LongitudinalAccessor, ID int64, t *testing.T) string {
	longitudinals, err := client.ReadBySubjectID(ID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetLongitudinalRenderer(longitudinals))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestLongitudinalHandler_GetLongitudinals(t *testing.T) {
	client := db.NewLongitudinalClient(testMgr.dbClient)
	handler := api.NewLongitudinalHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/longitudinal/1", nil), map[string]string{
				"id": "1",
			}),
			expectedBody:   generateExpectedLongitudinalBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/longitudinal/2", nil), map[string]string{
				"id": "2",
			}),
			expectedBody:   generateExpectedLongitudinalBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/longitudinal/0", nil), map[string]string{
				"id": "0",
			}),
			expectedBody:   generateExpectedLongitudinalBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetLongitudinals(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestLongitudinalHandler_PatchLongitudinal(t *testing.T) {
	client := db.NewLongitudinalClient(testMgr.dbClient)
	handler := api.NewLongitudinalHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 date update check] id:1 (demographic_consent_version_date => testDate): success",
			id:       1,
			payload:  map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (demographic_consent_version_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (demographic_consent_version_date => ''): success",
			id:       1,
			payload:  map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expected: map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (wants_diagnosis => something something): success",
			id:       1,
			payload:  map[string]interface{}{"wants_diagnosis": domain.NewNullString("something something")},
			expected: map[string]interface{}{"wants_diagnosis": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (wants_diagnosis => something something): success",
			id:       1,
			payload:  map[string]interface{}{"wants_diagnosis": domain.NewNullString("something something")},
			expected: map[string]interface{}{"wants_diagnosis": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (wants_diagnosis => ''): success",
			id:       1,
			payload:  map[string]interface{}{"wants_diagnosis": domain.NewNullString("")},
			expected: map[string]interface{}{"wants_diagnosis": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 bool update check] id:1 (subject_status_adrc_xfer => Yes): success",
			id:       1,
			payload:  map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (subject_status_adrc_xfer => Yes): success",
			id:       1,
			payload:  map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (subject_status_adrc_xfer => ''): success",
			id:       1,
			payload:  map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("")},
			expected: map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[4 check invalid id] id:0 (wants_diagnosis => No): err no rows",
			id:       0,
			payload:  map[string]interface{}{"wants_diagnosis": domain.NewNullString("No")},
			expected: map[string]interface{}{"wants_diagnosis": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.LongitudinalRoute, "PATCH", tc.payload, params, t)
			handler.PatchLongitudinal(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.Longitudinal](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestLongitudinalHandler_PostLongitudinal(t *testing.T) {
	client := db.NewLongitudinalClient(testMgr.dbClient)
	handler := api.NewLongitudinalHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[date upload check] id:13557 (demographic_consent_version_date => testDate): success",
			id:       13557,
			payload:  map[string]interface{}{"demographic_consent_version_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}, "first_name": "Jim", "last_name": "James"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:13557 (feedback_to => something something): success",
			id:       13557,
			payload:  map[string]interface{}{"feedback_to": domain.NewNullString("something something"), "first_name": "Jam", "last_name": "James"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[bool upload check] id:13557 (subject_status_adrc_xfer => Yes): success",
			id:       13557,
			payload:  map[string]interface{}{"subject_status_adrc_xfer": domain.NewNullString("Yes"), "first_name": "Jom", "last_name": "James"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.LongitudinalRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostLongitudinal(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.Longitudinal](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
