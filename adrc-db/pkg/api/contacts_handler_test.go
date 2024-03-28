package api_test

import (
	"encoding/json"
	"fmt"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedContactsBody(client domain.ContactsAccessor, subjectID int64, t *testing.T) string {
	contacts, err := client.ReadBySubjectID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetContactsRenderer(contacts))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestContactsHandler_GetContacts(t *testing.T) {
	client := db.NewContactsClient(testMgr.dbClient)
	handler := api.NewContactsHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/contacts/1", nil), map[string]string{"subject_id": "1"}),
			expectedBody:   generateExpectedContactsBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/contacts/4", nil), map[string]string{"subject_id": "4"}),
			expectedBody:   generateExpectedContactsBody(client, 4, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/contacts/3", nil), map[string]string{"subject_id": "3"}),
			expectedBody:   generateExpectedContactsBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/contacts/0", nil), map[string]string{"subject_id": "0"}),
			expectedBody:   generateExpectedContactsBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetContacts(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestContactsHandler_PatchContacts(t *testing.T) {
	client := db.NewContactsClient(testMgr.dbClient)
	handler := api.NewContactsHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 bool update check] id:33 (live_with_subject => true): success",
			id:       33,
			payload:  map[string]interface{}{"live_with_subject": domain.NewBool(true)},
			expected: map[string]interface{}{"live_with_subject": domain.NewBool(true)},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:33 (live_with_subject => true): success",
			id:       33,
			payload:  map[string]interface{}{"live_with_subject": domain.NewBool(true)},
			expected: map[string]interface{}{"live_with_subject": domain.NewBool(true)},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:33 (live_with_subject => false): success",
			id:       33,
			payload:  map[string]interface{}{"live_with_subject": domain.NewBool(false)},
			expected: map[string]interface{}{"live_with_subject": domain.NewBool(false)},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:33 (is_mailing_address_combo => something something): success",
			id:       33,
			payload:  map[string]interface{}{"is_mailing_address_combo": domain.NewNullString("something something")},
			expected: map[string]interface{}{"is_mailing_address_combo": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:33 (is_mailing_address_combo => something something): success",
			id:       33,
			payload:  map[string]interface{}{"is_mailing_address_combo": domain.NewNullString("something something")},
			expected: map[string]interface{}{"is_mailing_address_combo": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:33 (is_mailing_address_combo => ''): success",
			id:       33,
			payload:  map[string]interface{}{"is_mailing_address_combo": domain.NewNullString("")},
			expected: map[string]interface{}{"is_mailing_address_combo": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (live_with_subject => true): err no rows",
			id:       0,
			payload:  map[string]interface{}{"live_with_subject": domain.NewBool(true)},
			expected: map[string]interface{}{"live_with_subject": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.ContactsRoute, "PATCH", tc.payload, params, t)
			handler.PatchContacts(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.Contacts](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestContactsHandler_PostContacts(t *testing.T) {
	client := db.NewContactsClient(testMgr.dbClient)
	handler := api.NewContactsHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[bool upload check] id:3 (live_with_subject => true): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "first_name": "Jonathan", "last_name": "Joestar", "email_primary": "jojo@gmail.com", "live_with_subject": true},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:3 (is_mailing_address_combo => something something): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "first_name": "Jonathan", "last_name": "Joestar", "email_primary": "jojo@gmail.com", "is_mailing_address_combo": "something something"},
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
			req := GenerateRequest(api.ContactsRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_contacts"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostContacts(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.Contacts](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
