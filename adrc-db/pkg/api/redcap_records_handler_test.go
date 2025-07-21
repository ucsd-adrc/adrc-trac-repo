package api_test

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"sync"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/services"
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
	rs := services.NewRedcapService()
	client := db.NewRedcapRecordsClient(testMgr.dbClient, rs)
	handler := api.NewRedcapRecordsHandler(client, testMgr.v)

	rec := httptest.NewRecorder()
	req := AddChiUrlParams(httptest.NewRequest("GET", "/redcap_records/?queryBy=ingest", nil), map[string]string{})

	handler.GetAllRedcapRecords(rec, req)

	test := handlerTestCase{
		name:           "OK_1",
		rec:            httptest.NewRecorder(),
		req:            AddChiUrlParams(httptest.NewRequest("GET", "/redcap_records/?queryBy=ingest", nil), map[string]string{}),
		expectedBody:   generateExpectedRedcapRecordsBody(client, t),
		expectedHeader: jsonHeader,
	}

	t.Run(test.name, func(t *testing.T) {
		handler.GetAllRedcapRecords(test.rec, test.req)
		ValidateHandlerResponse(test, t)
	})
}

func TestRedcapRecordsHandler_ConcurrentRequests(t *testing.T) {
	var wg sync.WaitGroup
	numRequests := 10 // The number of concurrent requests to simulate

	for i := 0; i < numRequests; i++ {
		wg.Add(1)

		go func(i int) {
			defer wg.Done()

			resp, err := http.Get("http://localhost:8080/redcap_records?queryBy=ingest")
			if err != nil {
				t.Errorf("Request %d failed: %v", i, err)
			} else {

				body, err := io.ReadAll(resp.Body)
				if err != nil {
					t.Error(err)
				}

				fmt.Println(string(body))
				if resp.StatusCode != http.StatusOK {
					t.Errorf("Request %d failed with status: %v", i, resp.Status)
				}
			}
		}(i)
	}
	wg.Wait()
}
