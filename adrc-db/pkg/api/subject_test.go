package api

import (
	"context"
	"io/ioutil"
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
	"testing"

	"github.com/go-chi/chi/v5"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/app"
)

func AddChiUrlParams(req *http.Request, params map[string]string) *http.Request {
	ctx := chi.NewRouteContext()
	for k, v := range params {
		ctx.URLParams.Add(k, v)
	}

	return req.WithContext(context.WithValue(req.Context(), chi.RouteCtxKey, ctx))
}

func TestSubjectHandler_GetSubject(t *testing.T) {
	s := app.NewSubjectClient(testMgr.dbClient)
	h := NewSubjectHandler(s)

	expHeader := http.Header{}
	expHeader.Add("Content-Type", "application/json")

	tests := []struct {
		name           string
		rec            *httptest.ResponseRecorder
		req            *http.Request
		expectedBody   string
		expectedHeader http.Header
	}{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject/1", nil), map[string]string{
				"id": "1",
			}),
			expectedBody:   `{"subjects":[{"id":1,"create_date":"2023-08-18T21:56:06Z","create_by":"test_create","regtry_id":1,"first_name":"Jane","middle_name":"","last_name":"Doe","initial":"JD"}]}`,
			expectedHeader: expHeader,
		},
		{
			name: "EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject/0", nil), map[string]string{
				"id": "0",
			}),
			expectedBody:   `{"subjects":[]}`,
			expectedHeader: expHeader,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			h.GetSubject(tc.rec, tc.req)

			res := tc.rec.Result()
			defer res.Body.Close()

			if !reflect.DeepEqual(res.Header, tc.expectedHeader) {
				t.Errorf("expected header: %s\ngot: %s", tc.expectedHeader, res.Header)
			}

			var data []byte
			data, err := ioutil.ReadAll(res.Body)
			if err != nil {
				t.Errorf("expected no errors while reading response body, got: %v", err)
			}

			got := strings.TrimSpace(string(data))
			if string(got) != tc.expectedBody {
				t.Errorf("expected body: %s\ngot: %s", tc.expectedBody, got)
			}
		})
	}
}

func TestSubjectHandler_GetSubjects(t *testing.T) {
	s := app.NewSubjectClient(testMgr.dbClient)
	h := NewSubjectHandler(s)

	expHeader := http.Header{}
	expHeader.Add("Content-Type", "application/json")

	tc := struct {
		name           string
		rec            *httptest.ResponseRecorder
		req            *http.Request
		expectedBody   string
		expectedHeader http.Header
	}{
		name: "OK_1",
		rec:  httptest.NewRecorder(),
		req: AddChiUrlParams(httptest.NewRequest("GET", "/subject/1", nil), map[string]string{
			"id": "1",
		}),
		expectedBody:   `{"subjects":[{"id":1,"create_date":"2023-08-18T21:56:06Z","create_by":"test_create","regtry_id":1,"first_name":"Jane","middle_name":"","last_name":"Doe","initial":"JD"}]}`,
		expectedHeader: expHeader,
	}

	h.GetSubjects(tc.rec, tc.req)

	res := tc.rec.Result()
	defer res.Body.Close()

	if !reflect.DeepEqual(res.Header, tc.expectedHeader) {
		t.Errorf("expected header: %s\ngot: %s", tc.expectedHeader, res.Header)
	}

	var data []byte
	data, err := ioutil.ReadAll(res.Body)
	if err != nil {
		t.Errorf("expected no errors while reading response body, got: %v", err)
	}

	got := strings.TrimSpace(string(data))
	if string(got) != tc.expectedBody {
		t.Errorf("expected body: %s\ngot: %s", tc.expectedBody, got)
	}
}
