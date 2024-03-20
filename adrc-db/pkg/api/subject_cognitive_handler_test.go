package api_test

import (
	"encoding/json"
	"fmt"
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

func generateExpectedSubjectCognitiveBody(client domain.SubjectCognitiveAccessor, id int64, t *testing.T) string {
	subjectCognitive, err := client.ReadByID(id)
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
	if err := testMgr.dbClient.DB().Get(&total, "SELECT COUNT(id) FROM tbl_subject_screen;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_subject_screen ORDER BY id DESC limit 1;"); err != nil {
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

func TestSubjectCognitiveHandler_PatchSubjectCognitive(t *testing.T) {
	client := db.NewSubjectCognitiveClient(testMgr.dbClient)
	handler := api.NewSubjectCognitiveHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 select-one update check] id:1 (contact_dx => No): success",
			id:       1,
			payload:  map[string]interface{}{"contact_dx": domain.NewNullString("No")},
			expected: map[string]interface{}{"contact_dx": domain.NewNullString("No")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (contact_dx => No): success",
			id:       1,
			payload:  map[string]interface{}{"contact_dx": domain.NewNullString("No")},
			expected: map[string]interface{}{"contact_dx": domain.NewNullString("No")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (contact_dx => Unknown): success",
			id:       1,
			payload:  map[string]interface{}{"contact_dx": domain.NewNullString("Unknown")},
			expected: map[string]interface{}{"contact_dx": domain.NewNullString("Unknown")},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (contact_dx_source => something something): success",
			id:       1,
			payload:  map[string]interface{}{"contact_dx_source": domain.NewNullString("something something")},
			expected: map[string]interface{}{"contact_dx_source": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (contact_dx_source => something something): success",
			id:       1,
			payload:  map[string]interface{}{"contact_dx_source": domain.NewNullString("something something")},
			expected: map[string]interface{}{"contact_dx_source": domain.NewNullString("something something")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (contact_dx_source => ''): success",
			id:       1,
			payload:  map[string]interface{}{"contact_dx_source": domain.NewNullString("")},
			expected: map[string]interface{}{"contact_dx_source": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (contact_dx => No): err no rows",
			id:       0,
			payload:  map[string]interface{}{"contact_dx": domain.NewNullString("No")},
			expected: map[string]interface{}{"contact_dx": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectCognitiveRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectCognitive(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectCognitive](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectCognitiveHandler_PostSubjectCognitive(t *testing.T) {
	client := db.NewSubjectCognitiveClient(testMgr.dbClient)
	handler := api.NewSubjectCognitiveHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[select-one upload check] id:3 (contact_dx => No): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "contact_dx": domain.NewNullString("No")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:3 (contact_dx_source => something something): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "contact_dx_source": domain.NewNullString("something something")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"subject_id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectCognitiveRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_screen"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostSubjectCognitive(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectCognitive](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
