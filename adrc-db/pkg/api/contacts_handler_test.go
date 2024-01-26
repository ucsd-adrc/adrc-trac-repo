package api_test

import (
	"encoding/json"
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
