package api_test

import (
	"encoding/json"
	"net/http/httptest"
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

	response, err := json.Marshal(domain.GetStaffRenderer(staff))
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
			expectedBody:   generateExpectedStaffBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedStaffBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedStaffBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedStaffBody(client, 0, t),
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

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedStaffBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedStaffBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedStaffBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/staff/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedStaffBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetStaff(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}