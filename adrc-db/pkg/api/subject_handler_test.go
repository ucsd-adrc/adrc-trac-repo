package api_test

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"reflect"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/go-chi/chi/v5"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

type handlerRangeResponse struct {
	Subjects []domain.Subject `json:"subjects"`
	Offset   int64            `json:"offset"`
	Total    int64            `json:"total"`
}

type handlerTestCase struct {
	name           string
	rec            *httptest.ResponseRecorder
	req            *http.Request
	expectedBody   string
	expectedHeader http.Header
}

const createBy = "test_SubjectHandler"

var initSubjects = []domain.Subject{
	{
		CreateDate: time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:   createBy,
		RegtryId:   1,
		FirstName:  "Jane",
		LastName:   "Doe",
	},
	{
		CreateDate: time.Date(2021, 02, 21, 13, 13, 21, 0, time.UTC),
		CreateBy:   createBy,
		RegtryId:   2,
		FirstName:  "John",
		LastName:   "Doe",
	},
}

var expectedSubjects = []domain.Subject{
	{
		ID:         1,
		CreateDate: time.Date(2020, 06, 20, 14, 15, 20, 0, time.UTC),
		CreateBy:   createBy,
		RegtryId:   1,
		FirstName:  "Jane",
		LastName:   "Doe",
		Initials:   "JD",
	},
	{
		ID:         2,
		CreateDate: time.Date(2021, 02, 21, 13, 13, 21, 0, time.UTC),
		CreateBy:   createBy,
		RegtryId:   2,
		FirstName:  "John",
		LastName:   "Doe",
		Initials:   "JD",
	},
}

var jsonHeader = http.Header{
	http.CanonicalHeaderKey("content-type"): []string{"application/json"},
}

func AddChiUrlParams(req *http.Request, params map[string]string) *http.Request {
	ctx := chi.NewRouteContext()
	for k, v := range params {
		ctx.URLParams.Add(k, v)
	}

	return req.WithContext(context.WithValue(req.Context(), chi.RouteCtxKey, ctx))
}

func ValidateHandlerResponse(tc handlerTestCase, t *testing.T) {
	res := tc.rec.Result()
	defer res.Body.Close()

	if !reflect.DeepEqual(res.Header, tc.expectedHeader) {
		t.Errorf("expected header: %s\ngot: %s", tc.expectedHeader, res.Header)
	}

	var data []byte
	data, err := io.ReadAll(res.Body)
	if err != nil {
		t.Errorf("expected no errors while reading response body, got: %v", err)
	}

	got := strings.TrimSpace(string(data))
	if string(got) != tc.expectedBody {
		t.Errorf("expected body: %s\ngot: %s", tc.expectedBody, got)
	}
}

func resetTable(s domain.SubjectAccessor, t *testing.T) {
	if err := s.DeleteAll(); err != nil {
		t.Fatalf("encountered error while clearing table first, err: %s", err)
	}

	for expInd, subject := range initSubjects {
		gotInd, err := s.Create(subject)
		if err != nil {
			t.Fatalf("encountered error while populating table first, err: %s", err)
		}
		if gotInd != int64(expInd+1) {
			t.Fatalf("encountered discrepencency in generated ID. Expected: %d, Got: %d", expInd, gotInd)
		}
	}
}

func TestSubjectHandler_GetSubject(t *testing.T) {
	s := db.NewSubjectClient(testMgr.dbClient)
	h := api.NewSubjectHandler(s, testMgr.v)

	resetTable(s, t)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject/1", nil), map[string]string{
				"id": "1",
			}),
			expectedBody:   `{"subjects":[{"id":1,"create_date":"2020-06-20T14:15:20Z","create_by":"test_SubjectHandler","regtry_id":1,"first_name":"Jane","middle_name":"","last_name":"Doe","initials":"JD","recruitment_exclude_all_protocols":false,"recruitment_exclude_all_date":null,"recruitment_exclude_all_reason":"","recruitment_referral_source_id":0,"recruitment_referral_is_nonprof":false,"recruitment_facilitating_program_id":0,"recruitment_initial_contact_date":null,"recruitment_referral_comments":"","recruitment_comments":"","recruitment_packet_mailed_date_1":null,"recruitment_packet_mailed_date_2":null,"recruitment_signed_auth_received":null,"recruitment_perm_provide_enrollment_status_receive_date":null,"recruitment_enrollment_status_send_date":null}]}`,
			expectedHeader: jsonHeader,
		},
		{
			name: "EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject/0", nil), map[string]string{
				"id": "0",
			}),
			expectedBody:   `{"subjects":[]}`,
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject/2", nil), map[string]string{
				"id": "2",
			}),
			expectedBody:   `{"subjects":[{"id":2,"create_date":"2021-02-21T13:13:21Z","create_by":"test_SubjectHandler","regtry_id":2,"first_name":"John","middle_name":"","last_name":"Doe","initials":"JD","recruitment_exclude_all_protocols":false,"recruitment_exclude_all_date":null,"recruitment_exclude_all_reason":"","recruitment_referral_source_id":0,"recruitment_referral_is_nonprof":false,"recruitment_facilitating_program_id":0,"recruitment_initial_contact_date":null,"recruitment_referral_comments":"","recruitment_comments":"","recruitment_packet_mailed_date_1":null,"recruitment_packet_mailed_date_2":null,"recruitment_signed_auth_received":null,"recruitment_perm_provide_enrollment_status_receive_date":null,"recruitment_enrollment_status_send_date":null}]}`,
			expectedHeader: jsonHeader,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			h.GetSubject(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func GenerateRangeResponse(expectedSubjects []domain.Subject, expectedOffset int64, expectedTotal int64, t *testing.T) string {
	response, err := json.Marshal(handlerRangeResponse{
		Subjects: expectedSubjects,
		Offset:   expectedOffset,
		Total:    expectedTotal,
	})
	if err != nil {
		t.Fatalf("issue encountered while generating expected repsonse: %s", err)
	}

	return string(response)
}

func GenerateGetRequest(offset int64, limit int64, t *testing.T) *http.Request {
	req := httptest.NewRequest("GET", "/subject/", nil)
	query := req.URL.Query()
	query.Add("offset", fmt.Sprintf("%d", offset))
	query.Add("limit", fmt.Sprintf("%d", limit))
	req.URL.RawQuery = query.Encode()
	return req
}

func TestSubjectHandler_GetSubjects(t *testing.T) {
	s := db.NewSubjectClient(testMgr.dbClient)
	h := api.NewSubjectHandler(s, testMgr.v)

	bulkInsertSubjects := make([]domain.Subject, 20)
	bulkInsertedSubjects := make([]domain.Subject, 20)
	for i := range bulkInsertedSubjects {
		subject := domain.Subject{
			CreateBy:   createBy,
			CreateDate: time.Now().Round(time.Minute).UTC(),
			FirstName:  fmt.Sprintf("%d", i+1),
			LastName:   "",
		}
		bulkInsertSubjects[i] = subject

		subject.ID = int64(i + 1)
		subject.Initials = string(strconv.Itoa(i + 1)[0])
		bulkInsertedSubjects[i] = subject
	}

	tests := []struct {
		*handlerTestCase
		setup func()
	}{
		{
			handlerTestCase: &handlerTestCase{
				name:           "OK_reset",
				rec:            httptest.NewRecorder(),
				req:            httptest.NewRequest("GET", "/subject/", nil),
				expectedBody:   GenerateRangeResponse(expectedSubjects, 2, 2, t),
				expectedHeader: jsonHeader,
			},
			setup: func() {
				resetTable(s, t)
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "OK_Empty",
				rec:            httptest.NewRecorder(),
				req:            httptest.NewRequest("GET", "/subject/", nil),
				expectedBody:   GenerateRangeResponse([]domain.Subject{}, 0, 0, t),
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
				expectedBody:   GenerateRangeResponse(bulkInsertedSubjects, 20, 20, t),
				expectedHeader: jsonHeader,
			},
			setup: func() {
				if err := s.DeleteAll(); err != nil {
					t.Fatalf("encountered error while clearing table first, err: %s", err)
				}

				for i, subject := range bulkInsertSubjects {
					_, err := s.Create(subject)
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
				expectedBody:   GenerateRangeResponse(bulkInsertedSubjects[0:10], 10, 20, t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Page 10-20",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(10, 10, t),
				expectedBody:   GenerateRangeResponse(bulkInsertedSubjects[10:], 20, 20, t),
				expectedHeader: jsonHeader,
			},
		},
		{
			handlerTestCase: &handlerTestCase{
				name:           "Limit > total (whole table)",
				rec:            httptest.NewRecorder(),
				req:            GenerateGetRequest(0, 21, t),
				expectedBody:   GenerateRangeResponse(bulkInsertedSubjects, 20, 20, t),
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
			h.GetSubjects(tc.rec, tc.req)
			ValidateHandlerResponse(*tc.handlerTestCase, t)
		})
	}
}

func GeneratePostRequest(data any, endpoint string, t *testing.T) *http.Request {
	payload, err := json.Marshal(data)
	if err != nil {
		t.Fatalf("issue encountered while generating payload: %s", err)
	}

	req := httptest.NewRequest("POST", endpoint, bytes.NewReader(payload))
	req.Header.Set("content-type", "application/json")

	return req
}

func TestSubjectHandler_PostSubject(t *testing.T) {
	createBy := "test_SubjectHandlerPOST"
	s := db.NewSubjectClient(testMgr.dbClient)
	h := api.NewSubjectHandler(s, testMgr.v)

	if err := s.DeleteAll(); err != nil {
		t.Fatalf("encountered error while clearing table first, err: %s", err)
	}

	tests := []handlerTestCase{
		{
			name:           "Jane Doe (CreateDate: time.Now())",
			rec:            httptest.NewRecorder(),
			req:            GeneratePostRequest(domain.Subject{CreateDate: time.Now(), CreateBy: createBy, FirstName: "Jane", LastName: "Doe"}, api.SubjectRoute, t),
			expectedBody:   `{"id":1}`,
			expectedHeader: jsonHeader,
		},
		{
			name:           "duplicate unique field combo: (FirstName,LastName)",
			rec:            httptest.NewRecorder(),
			req:            GeneratePostRequest(domain.Subject{CreateDate: time.Now(), CreateBy: createBy, FirstName: "Jane", LastName: "Doe"}, api.SubjectRoute, t),
			expectedBody:   `{"status":"internal server error","error":"error on tbl_subject detected. ROLLBACK successful, error: Error 1062 (23000): Duplicate entry 'Jane-Doe' for key 'tbl_subject.first_name'"}`,
			expectedHeader: jsonHeader,
		},
		{
			name:           "missing req fields: FirstName, LastName",
			rec:            httptest.NewRecorder(),
			req:            GeneratePostRequest(domain.Subject{CreateBy: createBy}, api.SubjectRoute, t),
			expectedBody:   `{"status":"invalid request","error":"unparseable JSON payload: %s Key: 'Subject.FirstName' Error:Field validation for 'FirstName' failed on the 'required' tag\nKey: 'Subject.LastName' Error:Field validation for 'LastName' failed on the 'required' tag"}`,
			expectedHeader: jsonHeader,
		},
		{
			name:           "missing req field: LastName",
			rec:            httptest.NewRecorder(),
			req:            GeneratePostRequest(domain.Subject{CreateBy: createBy, FirstName: "Jane"}, api.SubjectRoute, t),
			expectedBody:   `{"status":"invalid request","error":"unparseable JSON payload: %s Key: 'Subject.LastName' Error:Field validation for 'LastName' failed on the 'required' tag"}`,
			expectedHeader: jsonHeader,
		},
		{
			name:           "invalid field: ID)",
			rec:            httptest.NewRecorder(),
			req:            GeneratePostRequest(domain.Subject{CreateBy: createBy, ID: 1, FirstName: "Jane", LastName: "Doe"}, api.SubjectRoute, t),
			expectedBody:   `{"status":"invalid request","error":"unparseable JSON payload: %s Key: 'Subject.ID' Error:Field validation for 'ID' failed on the 'isdefault' tag"}`,
			expectedHeader: jsonHeader,
		},
		{
			name:           "invalid field: Initials)",
			rec:            httptest.NewRecorder(),
			req:            GeneratePostRequest(domain.Subject{CreateBy: createBy, FirstName: "Jane", LastName: "Doe", Initials: "JD"}, api.SubjectRoute, t),
			expectedBody:   `{"status":"invalid request","error":"unparseable JSON payload: %s Key: 'Subject.Initials' Error:Field validation for 'Initials' failed on the 'isdefault' tag"}`,
			expectedHeader: jsonHeader,
		},
		// TODO: new test - "invalid X(invalid field type: RegtryID)",
		// TODO: new test - "invalid X(unknown field: Initial)",
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			h.PostSubject(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func GeneratePatchRequest(fields []string, data *domain.Subject, endpoint string, t *testing.T) *http.Request {
	structValues := reflect.ValueOf(data).Elem()
	structTypes := structValues.Type()

	payloadMap := make(map[string]interface{})
	for _, field := range fields {
		for i := 0; i < structTypes.NumField(); i++ {
			dbTag := structTypes.Field(i).Tag.Get("json")
			if dbTag == field {
				if structTypes.Field(i).Type == reflect.TypeOf(domain.NullDate{}) {
					nullDate := structValues.Field(i).Interface().(domain.NullDate)
					if nullDate.Valid {
						payloadMap[field] = nullDate.Time.Format(time.DateOnly)
					} else {
						payloadMap[field] = ""
					}
					break
				}
				payloadMap[field] = structValues.Field(i).Interface()
				break
			}
		}
	}

	payload, err := json.Marshal(payloadMap)
	if err != nil {
		t.Fatalf("issue encountered while generating payload: %s", err)
	}

	req := httptest.NewRequest("PATCH", endpoint, bytes.NewReader(payload))
	req.Header.Set("content-type", "application/json")

	return req
}

func generateExpectedSubjectBody(client domain.SubjectAccessor, subjectID int64, t *testing.T) string {
	subject, err := client.ReadByID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.PatchSubjectRenderer(subject))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}
func TestSubjectHandler_PatchSubject(t *testing.T) {
	createBy := "test_SubjectHandlerPATCH"
	s := db.NewSubjectClient(testMgr.dbClient)
	h := api.NewSubjectHandler(s, testMgr.v)

	resetTable(s, t)

	tests := []struct {
		handlerTest handlerTestCase
		id          int
	}{
		{
			handlerTest: handlerTestCase{
				name: "Jane Doe (Jane -> Jamie)",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest([]string{"first_name", "create_by"}, &domain.Subject{CreateBy: createBy, FirstName: "Jamie"}, api.SubjectRoute, t), map[string]string{
					"id": "1",
				}),
				expectedBody:   generateExpectedSubjectBody(s, 1, t),
				expectedHeader: jsonHeader,
			},
			id: 1,
		},
		{
			handlerTest: handlerTestCase{
				name: "John Doe (John -> Jane)",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest([]string{"first_name", "create_by"}, &domain.Subject{CreateBy: createBy, FirstName: "Jane"}, api.SubjectRoute, t), map[string]string{
					"id": "2",
				}),
				expectedBody:   generateExpectedSubjectBody(s, 2, t),
				expectedHeader: jsonHeader,
			},
			id: 2,
		},
		{
			handlerTest: handlerTestCase{
				name: "Jamie Doe ()",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest([]string{}, &domain.Subject{}, api.SubjectRoute, t), map[string]string{
					"id": "1",
				}),
				expectedBody:   generateExpectedSubjectBody(s, 1, t),
				expectedHeader: jsonHeader,
			},
			id: 1,
		},
		{
			handlerTest: handlerTestCase{
				name: "Jamie Doe (recruitment_exclude_all_date -> \"2023-09-20\")",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest([]string{"recruitment_exclude_all_date"}, &domain.Subject{ExcludeProtocolsDate: domain.NullDate{NullTime: sql.NullTime{Time: time.Now(), Valid: true}}}, api.SubjectRoute, t), map[string]string{
					"id": "1",
				}),
				expectedBody:   generateExpectedSubjectBody(s, 1, t),
				expectedHeader: jsonHeader,
			},
			id: 1,
		},
		{
			handlerTest: handlerTestCase{
				name: "Jamie Doe (recruitment_exclude_all_date -> \"\")",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest([]string{"recruitment_exclude_all_date"}, &domain.Subject{}, api.SubjectRoute, t), map[string]string{
					"id": "1",
				}),
				expectedBody:   generateExpectedSubjectBody(s, 1, t),
				expectedHeader: jsonHeader,
			},
			id: 1,
		},
		{
			handlerTest: handlerTestCase{
				name: "Jamie Doe (recruitment_exclude_all_protocols -> \"\")",
				rec:  httptest.NewRecorder(),
				req: AddChiUrlParams(GeneratePatchRequest([]string{"recruitment_exclude_all_protocols"}, &domain.Subject{}, api.SubjectRoute, t), map[string]string{
					"id": "1",
				}),
				expectedBody:   generateExpectedSubjectBody(s, 1, t),
				expectedHeader: jsonHeader,
			},
			id: 1,
		},
		// TODO: "Jamie Doe (recruitment_exclude_all_date -> improper-date)",
	}

	for _, tc := range tests {
		t.Run(tc.handlerTest.name, func(t *testing.T) {
			h.PatchSubject(tc.handlerTest.rec, tc.handlerTest.req)
			tc.handlerTest.expectedBody = generateExpectedSubjectBody(s, int64(tc.id), t)
			ValidateHandlerResponse(tc.handlerTest, t)
		})
	}
}

func TestSubjectHandler_DeleteSubject(t *testing.T) {
	s := db.NewSubjectClient(testMgr.dbClient)
	h := api.NewSubjectHandler(s, testMgr.v)

	resetTable(s, t)

	deleteByIDTests := []handlerTestCase{
		{
			name: "Jane (ID=1)",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("DELETE", "/subject/1", nil), map[string]string{
				"id": "1",
			}),
			expectedBody:   `{}`,
			expectedHeader: jsonHeader,
		},
		{
			name: "repeat Jane (ID=1)",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("DELETE", "/subject/1", nil), map[string]string{
				"id": "1",
			}),
			expectedBody:   `{}`,
			expectedHeader: jsonHeader,
		},
		{
			name: "nonexistant (ID=0)",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("DELETE", "/subject/1", nil), map[string]string{
				"id": "1",
			}),
			expectedBody:   `{}`,
			expectedHeader: jsonHeader,
		},
		{
			name: "John (ID=2)",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("DELETE", "/subject/2", nil), map[string]string{
				"id": "1",
			}),
			expectedBody:   `{}`,
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range deleteByIDTests {
		t.Run(tc.name, func(t *testing.T) {
			h.DeleteSubject(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectHandler_DeleteAllSubjects(t *testing.T) {
	s := db.NewSubjectClient(testMgr.dbClient)
	h := api.NewSubjectHandler(s, testMgr.v)

	resetTable(s, t)

	deleteAllTests := []handlerTestCase{
		{
			name:           "All (ID=[1,2])",
			rec:            httptest.NewRecorder(),
			req:            httptest.NewRequest("DELETE", "/subject/", nil),
			expectedBody:   `{}`,
			expectedHeader: jsonHeader,
		},
		{
			name:           "repeat All (ID=[])",
			rec:            httptest.NewRecorder(),
			req:            httptest.NewRequest("DELETE", "/subject/", nil),
			expectedBody:   `{}`,
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range deleteAllTests {
		t.Run(tc.name, func(t *testing.T) {
			h.DeleteAllSubjects(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}
