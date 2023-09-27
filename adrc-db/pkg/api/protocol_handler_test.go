package api_test

import (
	"database/sql"
	"encoding/json"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedProtocolBody(client domain.ProtocolAccessor, id int, t *testing.T) string {
	protocol, err := client.ReadByID(id)
	if err != nil {
		if err == sql.ErrNoRows {
			return string(`{"data":[]}`)
		}
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetProtocolRenderer([]domain.Protocol{protocol}))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestProtocolHandler_GetProtocol(t *testing.T) {
	client := db.NewProtocolClient(testMgr.dbClient)
	handler := api.NewProtocolHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/protocol/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedProtocolBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/protocol/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedProtocolBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/protocol/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedProtocolBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/protocol/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedProtocolBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetProtocol(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}
