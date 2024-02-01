package api_test

import (
	"database/sql"
	"encoding/json"
	"net/http/httptest"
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
