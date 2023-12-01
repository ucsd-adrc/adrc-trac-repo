package api_test

import (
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
		CreateDate:               time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:                 createBySubjectCognitive,
		ContactMemoryProbOnsetYr: "2022",
		MoCA:                     22,
		MSBrainScan:              "Yes",
	},
	{
		CreateDate:               time.Date(2021, 02, 21, 13, 13, 21, 0, time.UTC),
		CreateBy:                 createBySubjectCognitive,
		ContactMemoryProbOnsetYr: "2021",
		MoCA:                     21,
		MSBrainScan:              "No",
	},
	{
		CreateDate:               time.Date(2022, 04, 15, 13, 17, 21, 0, time.UTC),
		CreateBy:                 createBySubjectCognitive,
		ContactMemoryProbOnsetYr: "2020",
		MoCA:                     25,
		MSBrainScan:              "Yes",
	},
}

var expectedSubjectCognitives = []domain.SubjectCognitive{
	{
		ID:                       1,
		CreateDate:               time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:                 createBySubjectCognitive,
		ContactMemoryProbOnsetYr: "2022",
		MoCA:                     22,
		MSBrainScan:              "Yes",
	},
	{
		ID:                       2,
		CreateDate:               time.Date(2021, 02, 21, 13, 13, 21, 0, time.UTC),
		CreateBy:                 createBySubjectCognitive,
		ContactMemoryProbOnsetYr: "2021",
		MoCA:                     21,
		MSBrainScan:              "No",
	},
	{
		ID:                       3,
		CreateDate:               time.Date(2022, 04, 15, 13, 17, 21, 0, time.UTC),
		CreateBy:                 createBySubjectCognitive,
		ContactMemoryProbOnsetYr: "2020",
		MoCA:                     25,
		MSBrainScan:              "Yes",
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

func TestSubjectCognitiveHandler_GetSubjectCognitive(t *testing.T) {
	s := db.NewSubjectCognitiveClient(testMgr.dbClient)
	h := api.NewSubjectCognitiveHandler(s, testMgr.v)

	resetTableSubjectCognitive(s, t)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_cognitive/1", nil), map[string]string{
				"id": "1",
			}),
			expectedBody:   GenerateExpectedGetBody[domain.SubjectCognitive](s, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_cognitive/0", nil), map[string]string{
				"id": "0",
			}),
			expectedBody:   GenerateExpectedGetBody[domain.SubjectCognitive](s, 0, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_cognitive/2", nil), map[string]string{
				"id": "2",
			}),
			expectedBody:   GenerateExpectedGetBody[domain.SubjectCognitive](s, 2, t),
			expectedHeader: jsonHeader,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			h.GetSubjectCognitive(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectHandler_GetSubjectCognitives(t *testing.T) {
	s := db.NewSubjectCognitiveClient(testMgr.dbClient)
	h := api.NewSubjectCognitiveHandler(s, testMgr.v)

	bulkInsertSubjectCognitives := make([]domain.SubjectCognitive, 20)
	bulkInsertedSubjectCognitives := make([]domain.SubjectCognitive, 20)
	for i := range bulkInsertedSubjectCognitives {
		subjectCognitive := domain.SubjectCognitive{
			CreateBy:   createBy,
			CreateDate: time.Now().Round(time.Minute).UTC(),

			MoCA: int64(i + 1),
			MSBrainScan: func() string {
				if (i+1)%2 == 0 {
					return "Yes"
				}
				return "No"
			}(),
		}
		bulkInsertSubjectCognitives[i] = subjectCognitive

		subjectCognitive.ID = int64(i + 1)
		bulkInsertedSubjectCognitives[i] = subjectCognitive
	}

	tests := []struct {
		*handlerTestCase
		setup func()
	}{
		{
			handlerTestCase: &handlerTestCase{
				name:           "OK_reset",
				rec:            httptest.NewRecorder(),
				req:            httptest.NewRequest("GET", "/subject_cognitive/", nil),
				expectedBody:   GenerateRangeResponse(expectedSubjectCognitives, 2, 2, t),
				expectedHeader: jsonHeader,
			},
			setup: func() {
				resetTableSubjectCognitive(s, t)
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "OK_Empty",
				rec:            httptest.NewRecorder(),
				req:            httptest.NewRequest("GET", "/subject_cognitive/", nil),
				expectedBody:   GenerateRangeResponse([]domain.SubjectCognitive{}, 0, 0, t),
				expectedHeader: jsonHeader,
			},
			setup: func() {
				if err := s.DeleteAll(); err != nil {
					t.Fatalf("encountered error while clearing table first, err: %s", err)
				}
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Get whole table",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 0, t),
				expectedBody:   GenerateRangeResponse(bulkInsertedSubjectCognitives, 20, 20, t),
				expectedHeader: jsonHeader,
			},
			setup: func() {
				if err := s.DeleteAll(); err != nil {
					t.Fatalf("encountered error while clearing table first, err: %s", err)
				}

				for i, subjectCognitive := range bulkInsertSubjectCognitives {
					_, err := s.Create(subjectCognitive)
					if err != nil {
						t.Fatalf("encountered error while initializing table with subjects (%02d/20)", i)
					}
				}
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Page 1-10",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 10, t),
				expectedBody:   GenerateRangeResponse(bulkInsertedSubjectCognitives[0:10], 10, 20, t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Page 10-20",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(10, 10, t),
				expectedBody:   GenerateRangeResponse(bulkInsertedSubjectCognitives[10:], 20, 20, t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Limit > total (whole table)",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 21, t),
				expectedBody:   GenerateRangeResponse(bulkInsertedSubjectCognitives, 20, 20, t),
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
			h.GetSubjectCognitive(tc.rec, tc.req)
			ValidateHandlerResponse(*tc.handlerTestCase, t)
		})
	}
}
