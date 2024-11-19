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

func generateExpectedSubjectDemographicsBody(client domain.SubjectDemographicsAccessor, id int64, t *testing.T) string {
	demographics, err := client.ReadByID(id)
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
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_demographics/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedSubjectDemographicsBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_demographics/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedSubjectDemographicsBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_demographics/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedSubjectDemographicsBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_demographics/0", nil), map[string]string{"id": "0"}),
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

func TestSubjectDemographicsHandler_PatchSubjectDemographics(t *testing.T) {
	client := db.NewSubjectDemographicsClient(testMgr.dbClient)
	handler := api.NewSubjectDemographicsHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 select_one update check] id:1 (hispanic => Yes): success",
			id:       1,
			payload:  map[string]interface{}{"hispanic": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"hispanic": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (hispanic => Yes): success",
			id:       1,
			payload:  map[string]interface{}{"hispanic": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"hispanic": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (hispanic => No): success",
			id:       1,
			payload:  map[string]interface{}{"hispanic": domain.NewNullString("No")},
			expected: map[string]interface{}{"hispanic": domain.NewNullString("No")},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (education_highest => Some college): success",
			id:       1,
			payload:  map[string]interface{}{"education_highest": domain.NewNullString("Some college")},
			expected: map[string]interface{}{"education_highest": domain.NewNullString("Some college")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (education_highest => Some college): success",
			id:       1,
			payload:  map[string]interface{}{"education_highest": domain.NewNullString("Some college")},
			expected: map[string]interface{}{"education_highest": domain.NewNullString("Some college")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (education_highest => ''): success",
			id:       1,
			payload:  map[string]interface{}{"education_highest": domain.NewNullString("")},
			expected: map[string]interface{}{"education_highest": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 date update check] id:1 (dob => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"dob": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"dob": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (dob => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"dob": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"dob": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (dob => Null): success",
			id:       1,
			payload:  map[string]interface{}{"dob": domain.NullDate{}},
			expected: map[string]interface{}{"dob": domain.NullDate{}},
			wantErr:  false,
		},
		{
			name:     "[4 string array check] id:1 (demographic_race => ['White','Blue']): success",
			id:       1,
			payload:  map[string]interface{}{"demographic_race": domain.NewNullStringArr([]string{"White", "Blue", "Yellow Orange"})},
			expected: map[string]interface{}{"demographic_race": domain.NewNullStringArr([]string{"White", "Blue", "Yellow Orange"})},
			wantErr:  false,
		},
		{
			name:     "[4 string array check 2] id:1 (demographic_race => ['(Yellow \\ []Orange) bingo \" ', 'White']): success",
			id:       1,
			payload:  map[string]interface{}{"demographic_race": domain.NewNullStringArr([]string{"(Yellow \\ []Orange) bingo\" ", "White"})},
			expected: map[string]interface{}{"demographic_race": domain.NewNullStringArr([]string{"(Yellow \\ []Orange) bingo\" ", "White"})},
			wantErr:  false,
		},
		{
			name:     "[5 check invalid id] id:0 (hispanic => true): err no rows",
			id:       0,
			payload:  map[string]interface{}{"hispanic": domain.NewNullString("No")},
			expected: map[string]interface{}{"hispanic": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectDemographicsRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectDemographics(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectDemographics](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectDemographicsHandler_PostSubjectDemographics(t *testing.T) {
	client := db.NewSubjectDemographicsClient(testMgr.dbClient)
	handler := api.NewSubjectDemographicsHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[select_one upload check] id:13557 (hispanic => No): success",
			id:       13557,
			payload:  map[string]interface{}{"hispanic": domain.NewNullString("No"), "first_name": "John", "last_name": "Doe"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:13557 (education_highest => Some college): success",
			id:       13557,
			payload:  map[string]interface{}{"education_highest": domain.NewNullString("Some college"), "first_name": "John", "last_name": "Doe"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[date upload check] id:13557 (dob => testDate): success",
			id:       13557,
			payload:  map[string]interface{}{"dob": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}, "first_name": "John", "last_name": "Doe"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectDemographicsRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostSubjectDemographics(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectDemographics](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
