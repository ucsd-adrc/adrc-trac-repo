package api_test

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http/httptest"
	"reflect"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedStaffBody(client domain.StaffAccessor, subjectID int64, t *testing.T) string {
	staff, err := client.ReadByID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetStaffRenderer([]domain.Staff{staff}))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestStaffHandler_GetStaffByID(t *testing.T) {
	client := db.NewStaffClient(testMgr.dbClient)
	handler := api.NewStaffHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/1", nil), map[string]string{"id": "1"}),
			expectedBody:   GenerateExpectedGetBody[domain.Staff](client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/2", nil), map[string]string{"id": "2"}),
			expectedBody:   GenerateExpectedGetBody[domain.Staff](client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/3", nil), map[string]string{"id": "3"}),
			expectedBody:   GenerateExpectedGetBody[domain.Staff](client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/0", nil), map[string]string{"id": "0"}),
			expectedBody:   GenerateExpectedGetBody[domain.Staff](client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetStaffByID(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestStaffHandler_GetAllStaff(t *testing.T) {

	client := db.NewStaffClient(testMgr.dbClient)
	handler := api.NewStaffHandler(client, testMgr.v)

	var total int
	if err := testMgr.dbClient.DB().Get(&total, "SELECT COUNT(ID) FROM tbl_staff;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_staff ORDER BY id DESC limit 1;"); err != nil {
		t.Fatalf("encountered error while checking id for final entry")
	}

	wholeTable, err := client.ReadAll()
	if err != nil {
		t.Fatalf("encountered unepxected error whie reading entre table: %s", err)
	}

	tests := []struct {
		*handlerTestCase
		setup func()
	}{

		{
			handlerTestCase: &handlerTestCase{
				name:           "Get whole table",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 0, t),
				expectedBody:   GenerateRangeResponse[domain.StaffLookup](wholeTable, int64(finalKey), int64(total), t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Page 1-10",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 10, t),
				expectedBody:   GenerateRangeResponse[domain.StaffLookup](wholeTable[:10], 10, int64(total), t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Page 10-20",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(10, 10, t),
				expectedBody:   GenerateRangeResponse[domain.StaffLookup](wholeTable[10:20], 20, int64(total), t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Limit > total (whole table)",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, int64(total+1), t),
				expectedBody:   GenerateRangeResponse[domain.StaffLookup](wholeTable, int64(finalKey), int64(total), t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Invalid Offset (-1)",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(-1, 10, t),
				expectedBody:   `{"status":"invalid request","error":"invalid value for 'offset', must be unsigned int but received: -1"}`,
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Invalid limit (-1)",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, -1, t),
				expectedBody:   `{"status":"invalid request","error":"invalid value for 'limit', must be unsigned int but received: -1"}`,
				expectedHeader: jsonHeader,
			},
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if !reflect.ValueOf(tc.setup).IsNil() {
				tc.setup()
			}
			handler.GetStaff(tc.rec, tc.req)
			ValidateHandlerResponse(*tc.handlerTestCase, t)
		})
	}

	// client := db.NewStaffClient(testMgr.dbClient)
	// handler := api.NewStaffHandler(client, testMgr.v)

	// tests := []handlerTestCase{
	// 	{
	// 		name:           "OK_1",
	// 		rec:            httptest.NewRecorder(),
	// 		req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/1", nil), map[string]string{"id": "1"}),
	// 		expectedBody:   generateExpectedStaffBody(client, 1, t),
	// 		expectedHeader: jsonHeader,
	// 	},
	// 	{
	// 		name:           "OK_2",
	// 		rec:            httptest.NewRecorder(),
	// 		req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/2", nil), map[string]string{"id": "2"}),
	// 		expectedBody:   generateExpectedStaffBody(client, 2, t),
	// 		expectedHeader: jsonHeader,
	// 	},
	// 	{
	// 		name:           "OK_3",
	// 		rec:            httptest.NewRecorder(),
	// 		req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/3", nil), map[string]string{"id": "3"}),
	// 		expectedBody:   generateExpectedStaffBody(client, 3, t),
	// 		expectedHeader: jsonHeader,
	// 	},
	// 	{
	// 		name:           "OK_EMPTY_0",
	// 		rec:            httptest.NewRecorder(),
	// 		req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/0", nil), map[string]string{"id": "0"}),
	// 		expectedBody:   generateExpectedStaffBody(client, 0, t),
	// 		expectedHeader: jsonHeader,
	// 	},
	// }

	// for _, tc := range tests {
	// 	t.Run(tc.name, func(t *testing.T) {
	// 		handler.GetStaff(tc.rec, tc.req)
	// 		ValidateHandlerResponse(tc, t)
	// 	})
	// }
}

func TestStaffHandler_PatchStaff(t *testing.T) {
	client := db.NewStaffClient(testMgr.dbClient)
	handler := api.NewStaffHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[5 null int conv check] id:1 (staff_location_id => null): success",
			id:       1,
			payload:  map[string]interface{}{"staff_location_id": nil},
			expected: map[string]interface{}{"staff_location_id": domain.NullInt64{NullInt64: sql.NullInt64{Int64: 0, Valid: false}}},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.StaffRoute, "PATCH", tc.payload, params, t)
			handler.PatchStaff(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.Staff](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestStaffHandler_PostStaff(t *testing.T) {
	client := db.NewStaffClient(testMgr.dbClient)
	handler := api.NewStaffHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[date upload check] id:3 (outreach_visit_date => TestDate): success",
			id:       3,
			payload:  map[string]interface{}{"first_name": "Jonathan", "last_name": "Joestar", "outreach_visit_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[bool upload check] id:3 (is_from_ucsd => true): success",
			id:       3,
			payload:  map[string]interface{}{"first_name": "Jonathan", "last_name": "Joestar", "is_from_ucsd": true},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:3 (department => something something): success",
			id:       3,
			payload:  map[string]interface{}{"first_name": "Jonathan", "last_name": "Joestar", "department": domain.NewNullString("something something")},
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
			req := GenerateRequest(api.StaffRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_staff"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostStaff(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.Staff](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
