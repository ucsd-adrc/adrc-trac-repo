package api_test

import (
	"encoding/json"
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
