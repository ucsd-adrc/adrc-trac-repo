package api_test

import (
	"encoding/json"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedSubjectDemographicsBody(client domain.SubjectDemographicsAccessor, subjectID int64, t *testing.T) string {
	demographics, err := client.ReadByID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetSubjectDemographicsRenderer(demographics))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestSubjectDemographicsHandler_GetSubjectDemographics(t *testing.T) {
	client := db.NewSubjectDemographicsClient(testMgr.dbClient)
	handler := api.NewSubjectDemographicsHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectdemographics/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedSubjectDemographicsBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectdemographics/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedSubjectDemographicsBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectdemographics/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedSubjectDemographicsBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectdemographics/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedSubjectDemographicsBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectDemographics(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

