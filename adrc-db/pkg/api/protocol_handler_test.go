package api_test

import (
	"database/sql"
	"encoding/json"
	"net/http/httptest"
	"reflect"
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedProtocolBody(client domain.ProtocolAccessor, id int, t *testing.T) string {
	protocol, err := client.ReadByID(id)
	if err != nil {
		if err == sql.ErrNoRows {
			return string(`{"data":[]}`)
		}
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetProtocolRenderer([]domain.Protocol{protocol}))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestProtocolHandler_GetProtocol(t *testing.T) {
	client := db.NewProtocolClient(testMgr.dbClient)
	handler := api.NewProtocolHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/protocol/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedProtocolBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/protocol/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedProtocolBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/protocol/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedProtocolBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/protocol/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedProtocolBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetProtocol(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func generateExpectedProtocolRangeBody(client domain.ProtocolAccessor, id int, t *testing.T) string {
	protocol, err := client.ReadByID(id)
	if err != nil {
		if err == sql.ErrNoRows {
			return string(`{"data":[]}`)
		}
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetProtocolRenderer([]domain.Protocol{protocol}))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestProtocolHandler_GetProtocols(t *testing.T) {
	client := db.NewProtocolClient(testMgr.dbClient)
	handler := api.NewProtocolHandler(client, testMgr.v)

	var total int
	if err := testMgr.dbClient.DB().Get(&total, "SELECT COUNT(ID) FROM tbl_protocol;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_protocol ORDER BY id DESC limit 1;"); err != nil {
		t.Fatalf("encountered error while checking id for final entry")
	}

	wholeTable, err := client.ReadAll()
	if err != nil {
		t.Fatalf("encounered unepxected error whie reading entre table: %s", err)
	}

	tests := []struct {
		*handlerTestCase
		setup func()
	}{
		// {
		// 	handlerTestCase: &handlerTestCase{
		// 		name:           "OK_reset",
		// 		rec:            httptest.NewRecorder(),
		// 		req:            httptest.NewRequest("GET", "/protocol/", nil),
		// 		expectedBody:   GenerateRangeResponse[domain.Protocol](expectedProtocols, 2, 2, t),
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
		// 		req:            httptest.NewRequest("GET", "/protocol/", nil),
		// 		expectedBody:   GenerateRangeResponse[domain.Protocol]([]domain.Protocol{}, 0, 0, t),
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
				expectedBody:   GenerateRangeResponse[domain.Protocol](wholeTable, int64(finalKey), int64(total), t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Page 1-10",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 10, t),
				expectedBody:   GenerateRangeResponse[domain.Protocol](wholeTable[:10], 10, int64(total), t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Page 10-20",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(10, 10, t),
				expectedBody:   GenerateRangeResponse[domain.Protocol](wholeTable[10:20], 20, int64(total), t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Limit > total (whole table)",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, int64(total+1), t),
				expectedBody:   GenerateRangeResponse[domain.Protocol](wholeTable, int64(finalKey), int64(total), t),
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
			handler.GetProtocols(tc.rec, tc.req)
			ValidateHandlerResponse(*tc.handlerTestCase, t)
		})
	}
}

func generateExpectedProtocolPatchBody(client domain.ProtocolAccessor, id int, t *testing.T) string {
	protocol, err := client.ReadByID(id)
	if err != nil {
		if err == sql.ErrNoRows {
			return string(`{"data":[]}`)
		}
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.PatchProtocolRenderer(protocol))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}
func TestProtocolHandler_PatchProtocol(t *testing.T) {
	createBy := "test_ProtocolHandlerPATCH"
	client := db.NewProtocolClient(testMgr.dbClient)
	handler := api.NewProtocolHandler(client, testMgr.v)

	tests := []struct {
		handlerTest handlerTestCase
		id          int
	}{
		{
			handlerTest: handlerTestCase{
				name: "df (abbreviation NULL -> 'd')",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest[domain.Protocol]([]string{"abbreviation", "create_by"}, &domain.Protocol{CreateBy: createBy, Abbreviation: "D"}, api.ProtocolRoute, t), map[string]string{
					"id": "1",
				}),
				expectedBody:   generateExpectedProtocolPatchBody(client, 1, t),
				expectedHeader: jsonHeader,
			},
			id: 1,
		},
		{
			handlerTest: handlerTestCase{
				name: "X - Normal Aging MRI (assigned_subjects_count -> 10)",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest[domain.Protocol]([]string{"assigned_subjects_count", "create_by"}, &domain.Protocol{CreateBy: createBy, AssignedSubjectsCount: 10}, api.ProtocolRoute, t), map[string]string{
					"id": "2",
				}),
				expectedBody:   generateExpectedProtocolPatchBody(client, 2, t),
				expectedHeader: jsonHeader,
			},
			id: 2,
		},
		{
			handlerTest: handlerTestCase{
				name: "df ()",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest[domain.Protocol]([]string{}, &domain.Protocol{}, api.ProtocolRoute, t), map[string]string{
					"id": "1",
				}),
				expectedBody:   generateExpectedProtocolPatchBody(client, 1, t),
				expectedHeader: jsonHeader,
			},
			id: 1,
		},
		{
			handlerTest: handlerTestCase{
				name: "X - Normal Aging MRI (funding_start_date -> \"2023-09-26\")",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest[domain.Protocol]([]string{"funding_start_date"}, &domain.Protocol{FundingStartDate: domain.NullDate{NullTime: sql.NullTime{Time: time.Now(), Valid: true}}}, api.ProtocolRoute, t), map[string]string{
					"id": "2",
				}),
				expectedBody:   generateExpectedProtocolPatchBody(client, 2, t),
				expectedHeader: jsonHeader,
			},
			id: 2,
		},
		{
			handlerTest: handlerTestCase{
				name: "X - Normal Aging MRI (funding_start_date -> \"\")",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest[domain.Protocol]([]string{"funding_start_date"}, &domain.Protocol{}, api.ProtocolRoute, t), map[string]string{
					"id": "2",
				}),
				expectedBody:   generateExpectedProtocolPatchBody(client, 2, t),
				expectedHeader: jsonHeader,
			},
			id: 2,
		},
		{
			handlerTest: handlerTestCase{
				name: "X - Normal Aging MRI (require_mri -> \"\")",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest[domain.Protocol]([]string{"require_mri"}, &domain.Protocol{}, api.ProtocolRoute, t), map[string]string{
					"id": "2",
				}),
				expectedBody:   generateExpectedProtocolPatchBody(client, 2, t),
				expectedHeader: jsonHeader,
			},
			id: 2,
		},
		// TODO: "Jamie Doe (recruitment_exclude_all_date -> improper-date)",
	}

	for _, tc := range tests {
		t.Run(tc.handlerTest.name, func(t *testing.T) {
			handler.PatchProtocol(tc.handlerTest.rec, tc.handlerTest.req)
			tc.handlerTest.expectedBody = generateExpectedProtocolPatchBody(client, tc.id, t)
			ValidateHandlerResponse(tc.handlerTest, t)
		})
	}
}
