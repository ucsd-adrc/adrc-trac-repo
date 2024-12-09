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

func generateExpectedRedcapRecordsBody(client domain.RedcapRecordsAccessor, t *testing.T) string {
	contacts, err := client.GetDBRecords()
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetRedcapRecordsRenderer(contacts))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	fmt.Println(string(response))
	return string(response)
}

func TestRedcapRecordsHandler_GetAllRedcapRecords(t *testing.T) {
	client := db.NewRedcapRecordsClient(testMgr.dbClient)
	handler := api.NewRedcapRecordsHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/redcap_records/?queryBy=ingest", nil), map[string]string{}),
			expectedBody:   generateExpectedRedcapRecordsBody(client, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetAllRedcapRecords(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}
