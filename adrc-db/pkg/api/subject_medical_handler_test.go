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

func generateExpectedSubjectMedicalBody(client domain.SubjectMedicalAccessor, subjectID int64, t *testing.T) string {
	subjectmedical, err := client.ReadBySubjectID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetSubjectMedicalRenderer(subjectmedical))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestSubjectMedicalHandler_GetSubjectMedical(t *testing.T) {
	client := db.NewSubjectMedicalClient(testMgr.dbClient)
	handler := api.NewSubjectMedicalHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_medical/1", nil), map[string]string{"subject_id": "1"}),
			expectedBody:   generateExpectedSubjectMedicalBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_medical/2", nil), map[string]string{"subject_id": "2"}),
			expectedBody:   generateExpectedSubjectMedicalBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_41",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_medical/41", nil), map[string]string{"subject_id": "41"}),
			expectedBody:   generateExpectedSubjectMedicalBody(client, 41, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_medical/0", nil), map[string]string{"subject_id": "0"}),
			expectedBody:   generateExpectedSubjectMedicalBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectMedical(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectMedicalHandler_PatchSubjectMedical(t *testing.T) {
	client := db.NewSubjectMedicalClient(testMgr.dbClient)
	handler := api.NewSubjectMedicalHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 select-one update check] id:1 (ms_stroke => No): success",
			id:       1,
			payload:  map[string]interface{}{"ms_stroke": domain.NewNullString("No")},
			expected: map[string]interface{}{"ms_stroke": domain.NewNullString("No")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (ms_stroke => No): success",
			id:       1,
			payload:  map[string]interface{}{"ms_stroke": domain.NewNullString("No")},
			expected: map[string]interface{}{"ms_stroke": domain.NewNullString("No")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (ms_stroke => Unknown): success",
			id:       1,
			payload:  map[string]interface{}{"ms_stroke": domain.NewNullString("Unknown")},
			expected: map[string]interface{}{"ms_stroke": domain.NewNullString("Unknown")},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (ms_stroke_memo => something something): success",
			id:       1,
			payload:  map[string]interface{}{"ms_stroke_memo": domain.NewNullString("something something")},
			expected: map[string]interface{}{"ms_stroke_memo": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (ms_stroke_memo => something something): success",
			id:       1,
			payload:  map[string]interface{}{"ms_stroke_memo": domain.NewNullString("something something")},
			expected: map[string]interface{}{"ms_stroke_memo": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (ms_stroke_memo => ''): success",
			id:       1,
			payload:  map[string]interface{}{"ms_stroke_memo": domain.NewNullString("")},
			expected: map[string]interface{}{"ms_stroke_memo": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (ms_stroke => No): err no rows",
			id:       0,
			payload:  map[string]interface{}{"ms_stroke": domain.NewNullString("No")},
			expected: map[string]interface{}{"ms_stroke": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectMedicalRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectMedical(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectMedical](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectMedicalHandler_PostSubjectMedical(t *testing.T) {
	client := db.NewSubjectMedicalClient(testMgr.dbClient)
	handler := api.NewSubjectMedicalHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[select-one upload check] subject_id:5 (ms_stroke => No): success",
			id:       5,
			payload:  map[string]interface{}{"subject_id": 5, "ms_stroke": domain.NewNullString("No")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] subject_id:5 (ms_stroke_memo => something something): success",
			id:       5,
			payload:  map[string]interface{}{"subject_id": 5, "ms_stroke_memo": domain.NewNullString("something something")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[multitable insert check] subject_id:4 (demographic_procedure_agree_lumbar_puncture_con => 'something')",
			payload:  map[string]interface{}{"subject_id": 4, "demographic_procedure_agree_lumbar_puncture_con": domain.NewNullString("something")},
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
			req := GenerateRequest(api.SubjectMedicalRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_screen"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostSubjectMedical(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectMedical](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
