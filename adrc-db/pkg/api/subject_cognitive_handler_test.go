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

const createBySubjectCognitive = "test_SubjectCognitiveHandler"

var initSubjectCognitives = []domain.SubjectCognitive{
	{
		CreateDate:               		time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:                 		domain.NewNullString(createBySubjectCognitive),
		Contact_memory_prob_onset_yr: 	domain.NewNullString("2022"),
		Moca:                     		domain.NewNullInt64(22),
		Ms_brainscan:              		domain.NewNullString("Yes"),
	},
	{
		CreateDate:               		time.Date(2021, 02, 21, 13, 13, 21, 0, time.UTC),
		CreateBy:                 		domain.NewNullString(createBySubjectCognitive),
		Contact_memory_prob_onset_yr: 	domain.NewNullString("2021"),
		Moca:                     		domain.NewNullInt64(21),
		Ms_brainscan:              		domain.NewNullString("No"),
	},
	{
		CreateDate:               		time.Date(2022, 04, 15, 13, 17, 21, 0, time.UTC),
		CreateBy:                 		domain.NewNullString(createBySubjectCognitive),
		Contact_memory_prob_onset_yr: 	domain.NewNullString("2020"),
		Moca:                     		domain.NewNullInt64(25),
		Ms_brainscan:              		domain.NewNullString("Yes"),
	},
}

var expectedSubjectCognitives = []domain.SubjectCognitive{
	{
		ID:                       		1,
		CreateDate:               		time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:                 		domain.NewNullString(createBySubjectCognitive),
		Contact_memory_prob_onset_yr: 	domain.NewNullString("2022"),
		Moca:                     		domain.NewNullInt64(22),
		Ms_brainscan:              		domain.NewNullString("Yes"),
	},
	{
		ID:                       		2,
		CreateDate:               		time.Date(2021, 02, 21, 13, 13, 21, 0, time.UTC),
		CreateBy:                 		domain.NewNullString(createBySubjectCognitive),
		Contact_memory_prob_onset_yr: 	domain.NewNullString("2021"),
		Moca:                     		domain.NewNullInt64(21),
		Ms_brainscan:              		domain.NewNullString("No"),
	},
	{
		ID:                       		3,
		CreateDate:               		time.Date(2022, 04, 15, 13, 17, 21, 0, time.UTC),
		CreateBy:                 		domain.NewNullString(createBySubjectCognitive),
		Contact_memory_prob_onset_yr: 	domain.NewNullString("2020"),
		Moca:                     		domain.NewNullInt64(25),
		Ms_brainscan:              		domain.NewNullString("Yes"),
	},
}

var jsonHeaderSubjectCognitive = http.Header{
	http.CanonicalHeaderKey("content-type"): []string{"application/json"},
}

func resetTableSubjectCognitive(s domain.SubjectCognitiveAccessor, t *testing.T) {
	if err := s.DeleteAll(); err != nil {
		t.Fatalf("encountered error while clearing table first, err: %s", err)
	}

	for expInd, subjectCognitive := range initSubjectCognitives {
		gotInd, err := s.Create(subjectCognitive)
		if err != nil {
			t.Fatalf("encountered error while populating table first, err: %s", err)
		}
		if gotInd != int64(expInd+1) {
			t.Fatalf("encountered discrepencency in generated ID. Expected: %d, Got: %d", expInd, gotInd)
		}
	}
}

func generateExpectedSubjectCognitiveBody(client domain.SubjectCognitiveAccessor, subjectID int64, t *testing.T) string {
	subjectCognitive, err := client.ReadByID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetSubjectCognitiveRenderer(subjectCognitive))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestSubjectCognitiveHandler_GetSubjectCognitive(t *testing.T) {
	client := db.NewSubjectCognitiveClient(testMgr.dbClient)
	handler := api.NewSubjectCognitiveHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_cognitive/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedSubjectCognitiveBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_cognitive/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedSubjectCognitiveBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_cognitive/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedSubjectCognitiveBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_cognitive/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedSubjectCognitiveBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectCognitive(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectCognitiveHandler_GetSubjectCognitives(t *testing.T) {
	s := db.NewSubjectCognitiveClient(testMgr.dbClient)
	h := api.NewSubjectCognitiveHandler(s, testMgr.v)

	var total int
	if err := testMgr.dbClient.DB().Get(&total, "SELECT COUNT(id) FROM tbl_subject_cognitive;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_subject_cognitive ORDER BY id DESC limit 1;"); err != nil {
		t.Fatalf("encountered error while checking id for final entry")
	}

	t.Logf("query sucessful, received final key: %d", finalKey)

	wholeTable, err := s.ReadAll()
	if err != nil {
		t.Fatalf("encountered unepxected error whie reading entire table: %s", err)
	}

	t.Logf("query sucessful, received subjectCognitive count: %d", len(wholeTable))

	tests := []struct {
		*handlerTestCase
		setup func()
	}{

		{
			handlerTestCase: &handlerTestCase{
				name:           "Get whole table",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 0, t),
				expectedBody:   GenerateRangeResponse[domain.SubjectCognitive](wholeTable, int64(finalKey), int64(total), t),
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
			h.GetSubjectCognitives(tc.rec, tc.req)
			ValidateHandlerResponse(*tc.handlerTestCase, t)
		})
	}
}
