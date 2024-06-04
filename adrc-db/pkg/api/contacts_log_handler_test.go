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

func generateExpectedContactsLogBody(client domain.ContactsLogAccessor, subjectID int64, t *testing.T) string {
	contactsLog, err := client.ReadBySubjectID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetContactsLogRenderer(contactsLog))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestContactsLogHandler_GetContactsLog(t *testing.T) {
	client := db.NewContactsLogClient(testMgr.dbClient)
	handler := api.NewContactsLogHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/contacts_log/1", nil), map[string]string{
				"subject_id": "1",
			}),
			expectedBody:   generateExpectedContactsLogBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/contacts_log/2", nil), map[string]string{
				"subject_id": "2",
			}),
			expectedBody:   generateExpectedContactsLogBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/contacts_log/0", nil), map[string]string{
				"subject_id": "0",
			}),
			expectedBody:   generateExpectedContactsLogBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetContactsLog(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestContactsLogHandler_PatchContactsLog(t *testing.T) {
	client := db.NewContactsLogClient(testMgr.dbClient)
	handler := api.NewContactsLogHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 date update check] id:1 (date => testDate): success",
			id:       1,
			payload:  map[string]interface{}{"date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (date => testDate): success",
			id:       1,
			payload:  map[string]interface{}{"date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (date => ''): success",
			id:       1,
			payload:  map[string]interface{}{"date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expected: map[string]interface{}{"date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (username => something something): success",
			id:       1,
			payload:  map[string]interface{}{"username": domain.NewNullString("something something")},
			expected: map[string]interface{}{"username": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (username => something something): success",
			id:       1,
			payload:  map[string]interface{}{"username": domain.NewNullString("something something")},
			expected: map[string]interface{}{"username": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (username => 'empty'): success",
			id:       1,
			payload:  map[string]interface{}{"username": domain.NewNullString("empty")},
			expected: map[string]interface{}{"username": domain.NewNullString("empty")},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (username => No): err no rows",
			id:       0,
			payload:  map[string]interface{}{"username": domain.NewNullString("No")},
			expected: map[string]interface{}{"username": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.ContactsLogRoute, "PATCH", tc.payload, params, t)
			handler.PatchContactsLog(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.ContactsLog](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestContactsLogHandler_PostContactsLog(t *testing.T) {
	client := db.NewContactsLogClient(testMgr.dbClient)
	handler := api.NewContactsLogHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[text upload check] id:1 (username => something): success",
			id:       1,
			payload:  map[string]interface{}{"subject_id": 1, "username": domain.NewNullString("something")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[date upload check] id:2 (date => testDate): success",
			id:       2,
			payload:  map[string]interface{}{"subject_id": 2, "date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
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
			req := GenerateRequest(api.ContactsLogRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_contacts"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostContactsLog(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.ContactsLog](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
