package api_test

import (
	"encoding/json"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedScoreBblBody(client domain.ScoreBblAccessor, subjectID int64, t *testing.T) string {
	scoreBbl, err := client.ReadBySubjectID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetScoreBblRenderer(scoreBbl))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestScoreBblHandler_GetScoreBbl(t *testing.T) {
	client := db.NewScoreBblClient(testMgr.dbClient)
	handler := api.NewScoreBblHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/score_bbl/1", nil), map[string]string{"subject_id": "1"}),
			expectedBody:   generateExpectedScoreBblBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/score_bbl/4", nil), map[string]string{"subject_id": "4"}),
			expectedBody:   generateExpectedScoreBblBody(client, 4, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/score_bbl/3", nil), map[string]string{"subject_id": "3"}),
			expectedBody:   generateExpectedScoreBblBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/score_bbl/0", nil), map[string]string{"subject_id": "0"}),
			expectedBody:   generateExpectedScoreBblBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetScoreBbl(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}
