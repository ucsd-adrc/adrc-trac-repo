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

func TestScoreBblHandler_PatchScoreBbl(t *testing.T) {
	client := db.NewScoreBblClient(testMgr.dbClient)
	handler := api.NewScoreBblHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 select-one update check] id:799 (yr_in_study => 5): success",
			id:       799,
			payload:  map[string]interface{}{"yr_in_study": domain.NewNullInt64(5)},
			expected: map[string]interface{}{"yr_in_study": domain.NewNullInt64(5)},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:799 (yr_in_study => 5): success",
			id:       799,
			payload:  map[string]interface{}{"yr_in_study": domain.NewNullInt64(5)},
			expected: map[string]interface{}{"yr_in_study": domain.NewNullInt64(5)},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:799 (yr_in_study => 1): success",
			id:       799,
			payload:  map[string]interface{}{"yr_in_study": domain.NewNullInt64(1)},
			expected: map[string]interface{}{"yr_in_study": domain.NewNullInt64(1)},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:799 (cog_comment -> something something): success",
			id:       799,
			payload:  map[string]interface{}{"cog_comment": domain.NewNullString("something something")},
			expected: map[string]interface{}{"cog_comment": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:799 (cog_comment => something something): success",
			id:       799,
			payload:  map[string]interface{}{"cog_comment": domain.NewNullString("something something")},
			expected: map[string]interface{}{"cog_comment": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:799 (cog_comment => ''): success",
			id:       799,
			payload:  map[string]interface{}{"cog_comment": domain.NewNullString("")},
			expected: map[string]interface{}{"cog_comment": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 select-one update check] id:799 (cdr_glob => 5.4): success",
			id:       799,
			payload:  map[string]interface{}{"cdr_glob": domain.NewNullFloat64(5.4)},
			expected: map[string]interface{}{"cdr_glob": domain.NewNullFloat64(5.4)},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:799 (cdr_glob => 5.4): success",
			id:       799,
			payload:  map[string]interface{}{"cdr_glob": domain.NewNullFloat64(5.4)},
			expected: map[string]interface{}{"cdr_glob": domain.NewNullFloat64(5.4)},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:799 (cdr_glob => 1): success",
			id:       799,
			payload:  map[string]interface{}{"cdr_glob": domain.NewNullFloat64(1)},
			expected: map[string]interface{}{"cdr_glob": domain.NewNullFloat64(1)},
			wantErr:  false,
		},
		{
			name:     "[4 check invalid id] id:1 (contact_dx => No): err no rows",
			id:       1,
			payload:  map[string]interface{}{"contact_dx": domain.NewNullString("No")},
			expected: map[string]interface{}{"contact_dx": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.ScoreBblRoute, "PATCH", tc.payload, params, t)
			handler.PatchScoreBbl(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.ScoreBbl](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestScoreBblHandler_PostScoreBbl(t *testing.T) {
	client := db.NewScoreBblClient(testMgr.dbClient)
	handler := api.NewScoreBblHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[create one empty check] subject_id:3 (empty): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] subject_id:1 (cog_comment => something something): success",
			id:       1,
			payload:  map[string]interface{}{"subject_id": 1, "cog_comment": domain.NewNullString("something something")},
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
			req := GenerateRequest(api.ScoreBblRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_visits"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostScoreBbl(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.ScoreBbl](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.Delete(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
