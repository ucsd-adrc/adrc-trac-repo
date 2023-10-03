package api_test

import (
	"encoding/json"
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
