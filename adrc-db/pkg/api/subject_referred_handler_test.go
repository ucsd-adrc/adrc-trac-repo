package api_test

import (
	"database/sql"
	"encoding/json"
	"net/http/httptest"
	"reflect"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedSubjectReferredBody(client domain.SubjectReferredAccessor, id int, t *testing.T, readByFunc func(int) ([]domain.SubjectReferred, error)) string {
	subjectReferred, err := readByFunc(id)
	if err != nil {
		if err == sql.ErrNoRows {
			return string(`{"data":[]}`)
		}
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetSubjectReferredRenderer(subjectReferred))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestSubjectReferredHandler_GetSubjectReferredByProtocolID(t *testing.T) {
	client := db.NewSubjectReferredClient(testMgr.dbClient)
	handler := api.NewSubjectReferredHandler(client, testMgr.v)
	readByProtocol := client.ReadByProtocolID

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectReferred/1?queryBy=protocol", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedSubjectReferredBody(client, 1, t, readByProtocol),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectReferred/2?queryBy=protocol", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedSubjectReferredBody(client, 2, t, readByProtocol),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectReferred/3?queryBy=protocol", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedSubjectReferredBody(client, 3, t, readByProtocol),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectReferred/0?queryBy=protocol", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedSubjectReferredBody(client, 0, t, readByProtocol),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectReferred(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectReferredHandler_GetSubjectReferredBySubjectID(t *testing.T) {
	client := db.NewSubjectReferredClient(testMgr.dbClient)
	handler := api.NewSubjectReferredHandler(client, testMgr.v)
	readBySubject := client.ReadBySubjectID

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectReferred/1?queryBy=subject", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedSubjectReferredBody(client, 1, t, readBySubject),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectReferred/2?queryBy=subject", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedSubjectReferredBody(client, 2, t, readBySubject),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectReferred/3?queryBy=subject", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedSubjectReferredBody(client, 3, t, readBySubject),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subjectReferred/0?queryBy=subject", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedSubjectReferredBody(client, 0, t, readBySubject),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectReferred(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func generateExpectedSubjectRefferredRangeBody(client domain.SubjectReferredAccessor, offset int, limit int, t *testing.T) string {
	expectedData, expectedTotal, err := client.ReadRange(offset, limit)
	if err != nil {
		if err == sql.ErrNoRows {
			return string(`{"data":[]}`)
		}
		t.Fatalf("generateExpectedGetRangeBody: client.ReadRange(%d, %d) : %s", offset, limit, err)
	}

	response, err := json.Marshal(struct {
		Data   []domain.SubjectReferred `json:"data"`
		Offset int                      `json:"offset"`
		Total  int                      `json:"total"`
	}{
		Data:   expectedData,
		Offset: offset,
		Total:  expectedTotal,
	})
	if err != nil {
		t.Fatalf("generateExpectedGetRangeBody: issue encountered while generating expected repsonse: %s", err)
	}

	return string(response)
}

func TestSubjectReferredHandler_GetSubjectReferredRange(t *testing.T) {
	client := db.NewSubjectReferredClient(testMgr.dbClient)
	handler := api.NewSubjectReferredHandler(client, testMgr.v)

	var total int
	if err := testMgr.dbClient.DB().Get(&total, "SELECT COUNT(ID) FROM tbl_subject_referred;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_subject_referred ORDER BY id DESC limit 1;"); err != nil {
		t.Fatalf("encountered error while checking id for final entry")
	}

	tests := []struct {
		*handlerTestCase
		setup func()
	}{
		// {
		// 	handlerTestCase: &handlerTestCase{
		// 		name:           "OK_reset",
		// 		rec:            httptest.NewRecorder(),
		// 		req:            httptest.NewRequest("GET", "/subjectReferred/", nil),
		// 		expectedBody:   GenerateRangeResponse[domain.SubjectReferred](expectedSubjectReferreds, 2, 2, t),
		// 		expectedHeader: jsonHeader,
		// 	},
		// 	setup: func() {
		// 		resetTable(client, t)
		// 	},
		// },
		// {
		// 	handlerTestCase: &handlerTestCase{
		// 		name:           "OK_Empty",
		// 		rec:            httptest.NewRecorder(),
		// 		req:            httptest.NewRequest("GET", "/subjectReferred/", nil),
		// 		expectedBody:   GenerateRangeResponse[domain.SubjectReferred]([]domain.SubjectReferred{}, 0, 0, t),
		// 		expectedHeader: jsonHeader,
		// 	},
		// 	setup: func() {
		// 		if err := client.DeleteAll(); err != nil {
		// 			t.Fatalf("encountered error while clearing table first, err: %s", err)
		// 		}
		// 	},
		// },
		{
			handlerTestCase: &handlerTestCase{
				name:           "Get whole table",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 0, t),
				expectedBody:   generateExpectedSubjectRefferredRangeBody(client, 0, 0, t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Page 1-10",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 10, t),
				expectedBody:   generateExpectedSubjectRefferredRangeBody(client, 0, 10, t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Page 10-20",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(10, 10, t),
				expectedBody:   generateExpectedSubjectRefferredRangeBody(client, 10, 10, t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Limit > total (whole table)",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, int64(total+1), t),
				expectedBody:   generateExpectedSubjectRefferredRangeBody(client, 0, total+1, t),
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
			handler.GetSubjectReferredRange(tc.rec, tc.req)
			ValidateHandlerResponseV2[domain.SubjectReferred](*tc.handlerTestCase, t)
		})
	}
}
