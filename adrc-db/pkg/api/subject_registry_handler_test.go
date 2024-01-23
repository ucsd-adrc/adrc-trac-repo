package api_test

import (
	"encoding/json"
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
