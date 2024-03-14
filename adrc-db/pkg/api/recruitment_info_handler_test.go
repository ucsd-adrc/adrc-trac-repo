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

func generateExpectedRecruitmentInfoBody(client domain.RecruitmentInfoAccessor, subjectID int64, t *testing.T) string {
	recruitmentInfo, err := client.ReadBySubjectID(subjectID)
	if err != nil && err != sql.ErrNoRows {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	data := []domain.RecruitmentInfo{}
	if err != sql.ErrNoRows {
		data = recruitmentInfo
	}

	response, err := json.Marshal(domain.GetRecruitmentInfoRenderer(data))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestRecruitmentInfoHandler_GetRecruitmentInfo(t *testing.T) {
	client := db.NewRecruitmentInfoClient(testMgr.dbClient)
	handler := api.NewRecruitmentInfoHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_recruitment/1", nil), map[string]string{
				"subject_id": "1",
			}),
			expectedBody:   generateExpectedRecruitmentInfoBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_recruitment/2", nil), map[string]string{
				"subject_id": "2",
			}),
			expectedBody:   generateExpectedRecruitmentInfoBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_recruitment/0", nil), map[string]string{
				"subject_id": "0",
			}),
			expectedBody:   generateExpectedRecruitmentInfoBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetRecruitmentInfo(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestRecruitmentInfoHandler_PostRecruitmentInfo(t *testing.T) {
	client := db.NewRecruitmentInfoClient(testMgr.dbClient)
	handler := api.NewRecruitmentInfoHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[date upload check] id:2 (initial_contact_date => TestDate): success",
			id:       2,
			payload:  map[string]interface{}{"subject_id": 2, "initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[date parsing check] id:2 (initial_contact_date => \"\"): success",
			id:       2,
			payload:  map[string]interface{}{"subject_id": 2, "initial_contact_date": domain.NullDate{}},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:2 (comments => \"test text change\"): success",
			id:       2,
			payload:  map[string]interface{}{"subject_id": 2, "comments": "test text change"},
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
			req := GenerateRequest(api.RecruitmentInfoRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_recruitment"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostRecruitmentInfo(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.RecruitmentInfo](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}

func TestRecruitmentInfoHandler_PatchRecruitmentInfo(t *testing.T) {
	client := db.NewRecruitmentInfoClient(testMgr.dbClient)
	handler := api.NewRecruitmentInfoHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[2 date update check] id:1 (initial_contact_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (initial_contact_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (initial_contact_date => Null): success",
			id:       1,
			payload:  map[string]interface{}{"initial_contact_date": domain.NullDate{}},
			expected: map[string]interface{}{"initial_contact_date": domain.NullDate{}},
			wantErr:  false,
		},
		{
			name:     "[3 text update check] id:1 (comments => \"test text change\"): success",
			id:       1,
			payload:  map[string]interface{}{"comments": "test text change"},
			expected: map[string]interface{}{"comments": "test text change"},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (comments => \"test text change\"): success",
			id:       1,
			payload:  map[string]interface{}{"comments": "test text change"},
			expected: map[string]interface{}{"comments": "test text change"},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (comments => Null): success",
			id:       1,
			payload:  map[string]interface{}{"comments": ""},
			expected: map[string]interface{}{"comments": ""},
			wantErr:  false,
		},
		{
			name:     "[4 check invalid id] id:0 (comments => True): err no rows",
			id:       0,
			payload:  map[string]interface{}{"comments": nil},
			expected: map[string]interface{}{"comments": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.RecruitmentInfoRoute, "PATCH", tc.payload, params, t)
			handler.PatchRecruitmentInfo(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.RecruitmentInfo](res, tc.expected, tc.wantErr, t)
		})
	}
}
