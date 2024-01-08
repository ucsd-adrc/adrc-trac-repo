package api_test

import (
	"encoding/json"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedLongitudinalBody(client domain.LongitudinalAccessor, subjectID int64, t *testing.T) string {
	longitudinals, err := client.ReadBySubjectID(subjectID)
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
				"subject_id": "1",
			}),
			expectedBody:   generateExpectedLongitudinalBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/longitudinal/2", nil), map[string]string{
				"subject_id": "2",
			}),
			expectedBody:   generateExpectedLongitudinalBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/longitudinal/0", nil), map[string]string{
				"subject_id": "0",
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
