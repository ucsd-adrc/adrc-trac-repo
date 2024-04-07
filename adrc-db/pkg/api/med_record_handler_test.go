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

func generateExpectedRecordBody(client domain.MedRecordAccessor, subjectID int64, t *testing.T) string {
	records, err := client.ReadBySubjectID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetRecordsRenderer(records))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestMedRecordHandler_GetRecords(t *testing.T) {
	client := db.NewMedRecordClient(testMgr.dbClient)
	handler := api.NewMedRecordHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/med_record/1", nil), map[string]string{
				"subject_id": "1",
			}),
			expectedBody:   generateExpectedRecordBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/med_record/2", nil), map[string]string{
				"subject_id": "2",
			}),
			expectedBody:   generateExpectedRecordBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/med_record/0", nil), map[string]string{
				"subject_id": "0",
			}),
			expectedBody:   generateExpectedRecordBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetRecords(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestMedRecordHandler_PatchMedRecord(t *testing.T) {
	client := db.NewMedRecordClient(testMgr.dbClient)
	handler := api.NewMedRecordHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 date update check] id:1 (request_date => testDate): success",
			id:       1,
			payload:  map[string]interface{}{"request_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"request_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (request_date => testDate): success",
			id:       1,
			payload:  map[string]interface{}{"request_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"request_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (request_date => ''): success",
			id:       1,
			payload:  map[string]interface{}{"request_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expected: map[string]interface{}{"request_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (tel_primary => something something): success",
			id:       1,
			payload:  map[string]interface{}{"tel_primary": "something something"},
			expected: map[string]interface{}{"tel_primary": "something something"},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (tel_primary => something something): success",
			id:       1,
			payload:  map[string]interface{}{"tel_primary": "something something"},
			expected: map[string]interface{}{"tel_primary": "something something"},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (tel_primary => ''): success",
			id:       1,
			payload:  map[string]interface{}{"tel_primary": ""},
			expected: map[string]interface{}{"tel_primary": ""},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (tel_primary => No): err no rows",
			id:       0,
			payload:  map[string]interface{}{"tel_primary": "No"},
			expected: map[string]interface{}{"tel_primary": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.MedRecordRoute, "PATCH", tc.payload, params, t)
			handler.PatchMedRecord(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.MedRecord](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestMedRecordHandler_PostMedRecord(t *testing.T) {
	client := db.NewMedRecordClient(testMgr.dbClient)
	handler := api.NewMedRecordHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[text upload check] id:2 (tel_primary => something): success",
			id:       2,
			payload:  map[string]interface{}{"subject_id": 2, "staff_id": 1, "tel_primary": "something", "first_name": "John", "last_name": "Doe"},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[date upload check] id:2 (request_date => testDate): success",
			id:       2,
			payload:  map[string]interface{}{"subject_id": 2, "staff_id": 1, "request_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}, "first_name": "John", "last_name": "Doe"},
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
			req := GenerateRequest(api.MedRecordRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_recruitment_med_record"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostMedRecord(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.MedRecord](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
