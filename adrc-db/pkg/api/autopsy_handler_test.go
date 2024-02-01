package api_test

import (
	"encoding/json"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedAutopsyBody(client domain.AutopsyAccessor, id int64, t *testing.T) string {
	autopsy, err := client.ReadByID(id)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetAutopsyRenderer([]domain.Autopsy{autopsy}))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestAutopsyHandler_GetAutopsy(t *testing.T) {
	client := db.NewAutopsyClient(testMgr.dbClient)
	handler := api.NewAutopsyHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/autopsy/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedAutopsyBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/autopsy/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedAutopsyBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/autopsy/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedAutopsyBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/autopsy/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedAutopsyBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetAutopsy(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}
