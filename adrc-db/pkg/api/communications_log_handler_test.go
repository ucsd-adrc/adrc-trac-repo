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

func generateExpectedCommunicationsLogBody(client domain.CommunicationsLogAccessor, subjectID int64, t *testing.T) string {
	communicationsLog, err := client.ReadBySubjectID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetCommunicationsLogRenderer(communicationsLog))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestCommunicationsLogHandler_GetCommunicationsLog(t *testing.T) {
	client := db.NewCommunicationsLogClient(testMgr.dbClient)
	handler := api.NewCommunicationsLogHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/communications_log/1", nil), map[string]string{
				"subject_id": "1",
			}),
			expectedBody:   generateExpectedCommunicationsLogBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/communications_log/2", nil), map[string]string{
				"subject_id": "2",
			}),
			expectedBody:   generateExpectedCommunicationsLogBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/communications_log/0", nil), map[string]string{
				"subject_id": "0",
			}),
			expectedBody:   generateExpectedCommunicationsLogBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetCommunicationsLog(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestCommunicationsLogHandler_PatchCommunicationsLog(t *testing.T) {
	client := db.NewCommunicationsLogClient(testMgr.dbClient)
	handler := api.NewCommunicationsLogHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 date update check] id:1 (contact_date_and_time => testDate): success",
			id:       1,
			payload:  map[string]interface{}{"contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (contact_date_and_time => testDate): success",
			id:       1,
			payload:  map[string]interface{}{"contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (contact_date_and_time => ''): success",
			id:       1,
			payload:  map[string]interface{}{"contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Valid: true}}},
			expected: map[string]interface{}{"contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (contacted_by => something something): success",
			id:       1,
			payload:  map[string]interface{}{"contacted_by": domain.NewNullString("something something")},
			expected: map[string]interface{}{"contacted_by": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (contacted_by => something something): success",
			id:       1,
			payload:  map[string]interface{}{"contacted_by": domain.NewNullString("something something")},
			expected: map[string]interface{}{"contacted_by": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (contacted_by => 'empty'): success",
			id:       1,
			payload:  map[string]interface{}{"contacted_by": domain.NewNullString("empty")},
			expected: map[string]interface{}{"contacted_by": domain.NewNullString("empty")},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (contacted_by => No): err no rows",
			id:       0,
			payload:  map[string]interface{}{"contacted_by": domain.NewNullString("No")},
			expected: map[string]interface{}{"contacted_by": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.CommunicationsLogRoute, "PATCH", tc.payload, params, t)
			handler.PatchCommunicationsLog(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.CommunicationsLog](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestCommunicationsLogHandler_PostCommunicationsLog(t *testing.T) {
	client := db.NewCommunicationsLogClient(testMgr.dbClient)
	handler := api.NewCommunicationsLogHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[text upload check] id:3 (contacted_by => something): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "protocol_id": 1, "contacted_by": domain.NewNullString("something")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[date upload check] id:4 (contact_date => testDate): success",
			id:       4,
			payload:  map[string]interface{}{"subject_id": 4, "protocol_id": 1, "contact_date_and_time": domain.NullDateTime{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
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
			req := GenerateRequest(api.CommunicationsLogRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_communications_log"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostCommunicationsLog(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.CommunicationsLog](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
