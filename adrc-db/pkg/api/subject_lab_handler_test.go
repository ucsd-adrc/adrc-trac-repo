package api_test

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"reflect"
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const createBySubjectLab = "test_SubjectLabHandler"

var initSubjectLabs = []domain.SubjectLab{
	{
		CreateDate:     time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:       createBySubjectLab,
		LpADRCVis:      1,
		MriScannerType: "3T",
		LpCCSExtracted: 20,
	},
	{
		CreateDate:     time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:       createBySubjectLab,
		LpADRCVis:      2,
		MriScannerType: "1.5",
		LpCCSExtracted: 20,
	},
	{
		CreateDate:     time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:       createBySubjectLab,
		LpADRCVis:      4,
		MriScannerType: "1.5",
		LpCCSExtracted: 23,
	},
}

var expectedSubjectLabs = []domain.SubjectLab{
	{
		CreateDate:     time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:       createBySubjectLab,
		LpADRCVis:      1,
		MriScannerType: "3T",
		LpCCSExtracted: 20,
	},
	{
		CreateDate:     time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:       createBySubjectLab,
		LpADRCVis:      2,
		MriScannerType: "1.5",
		LpCCSExtracted: 20,
	},
	{
		CreateDate:     time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:       createBySubjectLab,
		LpADRCVis:      4,
		MriScannerType: "1.5",
		LpCCSExtracted: 23,
	},
}

var jsonHeaderSubjectLab = http.Header{
	http.CanonicalHeaderKey("content-type"): []string{"application/json"},
}

func resetTableSubjectLab(s domain.SubjectLabAccessor, t *testing.T) {
	if err := s.DeleteAll(); err != nil {
		t.Fatalf("encountered error while clearing table first, err: %s", err)
	}

	for expInd, subjectLab := range initSubjectLabs {
		gotInd, err := s.Create(subjectLab)
		if err != nil {
			t.Fatalf("encountered error while populating table first, err: %s", err)
		}
		if gotInd != int64(expInd+1) {
			t.Fatalf("encountered discrepencency in generated ID. Expected: %d, Got: %d", expInd, gotInd)
		}
	}
}

func generateExpectedSubjectLabBody(client domain.SubjectLabAccessor, subjectID int64, t *testing.T) string {
	subjectLab, err := client.ReadByID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetSubjectLabRenderer(subjectLab))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestSubjectLabHandler_GetSubjectLab(t *testing.T) {
	client := db.NewSubjectLabClient(testMgr.dbClient)
	handler := api.NewSubjectLabHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_lab/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedSubjectLabBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_lab/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedSubjectLabBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_lab/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedSubjectLabBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_lab/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedSubjectLabBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectLab(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectLabHandler_GetSubjectLabs(t *testing.T) {
	s := db.NewSubjectLabClient(testMgr.dbClient)
	h := api.NewSubjectLabHandler(s, testMgr.v)

	var total int
	if err := testMgr.dbClient.DB().Get(&total, "SELECT COUNT(id) FROM tbl_subject_lab;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_subject_lab ORDER BY id DESC limit 1;"); err != nil {
		t.Fatalf("encountered error while checking id for final entry")
	}

	t.Logf("query sucessful, received final key: %d", finalKey)

	wholeTable, err := s.ReadAll()
	if err != nil {
		t.Fatalf("encountered unepxected error whie reading entire table: %s", err)
	}

	t.Logf("query sucessful, received subjectLab count: %d", len(wholeTable))

	tests := []struct {
		*handlerTestCase
		setup func()
	}{

		{
			handlerTestCase: &handlerTestCase{
				name:           "Get whole table",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 0, t),
				expectedBody:   GenerateRangeResponse[domain.SubjectLab](wholeTable, int64(finalKey), int64(total), t),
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
			h.GetSubjectLabs(tc.rec, tc.req)
			ValidateHandlerResponse(*tc.handlerTestCase, t)
		})
	}
}
