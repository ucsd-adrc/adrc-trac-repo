package api

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
	"testing"
	"time"

	"github.com/go-chi/chi/v5"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

type handlerTestCase struct {
	name           string
	rec            *httptest.ResponseRecorder
	req            *http.Request
	expectedBody   string
	expectedHeader http.Header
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

func TestSubjectHandler_GetSubject(t *testing.T) {
	s := db.NewSubjectClient(testMgr.dbClient)
	h := NewSubjectHandler(s, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject/1", nil), map[string]string{
				"id": "1",
			}),
			expectedBody:   `{"subjects":[{"id":1,"create_date":"2023-08-18T21:56:06Z","create_by":"test_create","regtry_id":1,"first_name":"Jane","middle_name":"","last_name":"Doe","initial":"JD"}]}`,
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
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			h.GetSubject(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectHandler_GetSubjects(t *testing.T) {
	s := db.NewSubjectClient(testMgr.dbClient)
	h := NewSubjectHandler(s, testMgr.v)

	tc := handlerTestCase{
		name: "OK_1",
		rec:  httptest.NewRecorder(),
		req: AddChiUrlParams(httptest.NewRequest("GET", "/subject/1", nil), map[string]string{
			"id": "1",
		}),
		expectedBody:   `{"subjects":[{"id":1,"create_date":"2023-08-18T21:56:06Z","create_by":"test_create","regtry_id":1,"first_name":"Jane","middle_name":"","last_name":"Doe","initial":"JD"}]}`,
		expectedHeader: jsonHeader,
	}

	h.GetSubjects(tc.rec, tc.req)
	ValidateHandlerResponse(tc, t)
}

func GeneratePostRequest(T any, endpoint string, t *testing.T) *http.Request {
	payload, err := json.Marshal(T)
	if err != nil {
		t.Fatalf("issue encountered while generating payload: %s", err)
	}

	req := httptest.NewRequest("POST", endpoint, bytes.NewReader(payload))
	req.Header.Set("content-type", "application/json")

	return req
}

func TestSubjectHandler_PostSubject(t *testing.T) {
	// TODO: clear table first
	// TODO: new test - "missing req fields: FirstName, LastName",
	// TODO: new test - "missing req field: LastName",
	// TODO: new test - "invalid X(invalid field type: RegtryID)",
	// TODO: new test - "invalid X(invalid field: ID)"
	// TODO: new test - "invalid X(invalid field: Initial)"
	s := db.NewSubjectClient(testMgr.dbClient)
	h := NewSubjectHandler(s, testMgr.v)

	tests := []handlerTestCase{
		// {
		// 	name: "valid (Date,By,First,Last)",
		// 	rec:  httptest.NewRecorder(),
		// 	req: GeneratePostRequest(domain.Subject{
		// 		CreateDate: time.Now(),
		// 		CreateBy:   "test_postSubject",
		// 		FirstName:  "Hazel",
		// 		LastName:   "Lee",
		// 	}, SubjectRoute, t),
		// 	expectedBody:   `{"id":2}`,
		// 	expectedHeader: jsonHeader,
		// },
		{
			name: "invalid (duplicate)",
			rec:  httptest.NewRecorder(),
			req: GeneratePostRequest(domain.Subject{
				CreateDate: time.Now(),
				CreateBy:   "test_SubjectHandlerPost",
				FirstName:  "Hazel",
				LastName:   "Lee",
			}, SubjectRoute, t),
			expectedBody:   `{"status":"internal server error","error":"Error 1062 (23000): Duplicate entry 'Hazel-Lee' for key 'tbl_subject.first_name'"}`,
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			h.PostSubject(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}
