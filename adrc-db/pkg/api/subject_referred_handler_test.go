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

func TestSubjectReferredHandler_PatchSubjectReferred(t *testing.T) {
	client := db.NewSubjectReferredClient(testMgr.dbClient)
	handler := api.NewSubjectReferredHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 text update check] id:565 (last_dx => some): success",
			id:       565,
			payload:  map[string]interface{}{"last_dx": domain.NewNullString("some")},
			expected: map[string]interface{}{"last_dx": domain.NewNullString("some")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:565 (last_dx => some): success",
			id:       565,
			payload:  map[string]interface{}{"last_dx": domain.NewNullString("some")},
			expected: map[string]interface{}{"last_dx": domain.NewNullString("some")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:565 (last_dx => ''): success",
			id:       565,
			payload:  map[string]interface{}{"last_dx": domain.NewNullString("")},
			expected: map[string]interface{}{"last_dx": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[2 date update check] id:565 (initial_contact_date => TestDate): success",
			id:       565,
			payload:  map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:565 (initial_contact_date => TestDate): success",
			id:       565,
			payload:  map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:565 (initial_contact_date => Null): success",
			id:       565,
			payload:  map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expected: map[string]interface{}{"initial_contact_date": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (last_dx => true): err no rows",
			id:       0,
			payload:  map[string]interface{}{"last_dx": domain.NewNullString("some")},
			expected: map[string]interface{}{"last_dx": domain.NewNullString("")},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectReferredRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectReferred(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectReferred](res, tc.expected, tc.wantErr, t)
		})
	}
}
