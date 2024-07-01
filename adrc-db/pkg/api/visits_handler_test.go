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

func generateExpectedVisitsBody(client domain.VisitsAccessor, subjectID int64, t *testing.T) string {
	records, err := client.ReadBySubjectID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetVisitsRenderer(records))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestVisitsHandler_GetVisits(t *testing.T) {
	client := db.NewVisitsClient(testMgr.dbClient)
	handler := api.NewVisitsHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/visits/1", nil), map[string]string{
				"subject_id": "1",
			}),
			expectedBody:   generateExpectedVisitsBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/visits/2", nil), map[string]string{
				"subject_id": "2",
			}),
			expectedBody:   generateExpectedVisitsBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/visits/0", nil), map[string]string{
				"subject_id": "0",
			}),
			expectedBody:   generateExpectedVisitsBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetVisits(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestVisitsHandler_PatchVisits(t *testing.T) {
	client := db.NewVisitsClient(testMgr.dbClient)
	handler := api.NewVisitsHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 date update check] id:799 (neuro_date => testDate): success",
			id:       799,
			payload:  map[string]interface{}{"neuro_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"neuro_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:799 (neuro_date => testDate): success",
			id:       799,
			payload:  map[string]interface{}{"neuro_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"neuro_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:799 (neuro_date => ''): success",
			id:       799,
			payload:  map[string]interface{}{"neuro_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expected: map[string]interface{}{"neuro_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:799 (notes => something something): success",
			id:       799,
			payload:  map[string]interface{}{"notes": "something something"},
			expected: map[string]interface{}{"notes": "something something"},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:799 (notes => something something): success",
			id:       799,
			payload:  map[string]interface{}{"notes": "something something"},
			expected: map[string]interface{}{"notes": "something something"},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:799 (notes => ''): success",
			id:       799,
			payload:  map[string]interface{}{"notes": ""},
			expected: map[string]interface{}{"notes": ""},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (notes => No): err no rows",
			id:       0,
			payload:  map[string]interface{}{"notes": "No"},
			expected: map[string]interface{}{"notes": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.VisitsRoute, "PATCH", tc.payload, params, t)
			handler.PatchVisits(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.Visits](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestVisitsHandler_PostVisits(t *testing.T) {
	client := db.NewVisitsClient(testMgr.dbClient)
	handler := api.NewVisitsHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[empty upload check] subject_id:5 (empty): success",
			id:       5,
			payload:  map[string]interface{}{"subject_id": 5},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] subject_id:5 (coordinator_location => something something): success",
			id:       5,
			payload:  map[string]interface{}{"subject_id": 5, "coordinator_location": domain.NewNullString("something something")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"subject_id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.VisitsRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_visits"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostVisits(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.Visits](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
