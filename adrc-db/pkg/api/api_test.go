package api_test

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"sync"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestGetSubjectRoute(t *testing.T) {
	subject_id := 1
	emptyPayload := map[string]interface{}{}
	params := map[string]string{
		"id": fmt.Sprintf("%d", subject_id),
	}
	endpoint := fmt.Sprintf("%s/%d", api.SubjectRoute, subject_id)
	req := GenerateRequest(endpoint, "GET", emptyPayload, params, t)
	req.Header.Set("X_aduser", "e1flastname")
	req.Header.Set("is_test", "true")

	rec := httptest.NewRecorder()

	testMgr.r.ServeHTTP(rec, req)

	res := rec.Result()
	defer res.Body.Close()

	ValidateHandlerResponseV5[domain.RecruitmentInfo](res, map[string]interface{}{}, false, false, false, t)
}

func sendConcurrentRequest(
	req *http.Request,
	expectedResult map[string]interface{},
	t *testing.T,
	wg *sync.WaitGroup,
) {
	defer wg.Done()

	rec := httptest.NewRecorder()
	testMgr.r.ServeHTTP(rec, req)

	res := rec.Result()
	defer res.Body.Close()

	ValidateHandlerResponseV5[domain.Subject](res, expectedResult, false, false, false, t)
}

func TestGetSubjectRouteConcurrency(t *testing.T) {
	// Setup concurrency
	var wg sync.WaitGroup

	// Setup requests
	subject_id := 10
	adUsers := []string{"e1flastname", "e2flastname"}
	requests := []struct {
		endpoint        string
		payload         map[string]interface{}
		params          map[string]string
		expectedResults map[string]interface{}
	}{
		{
			endpoint: fmt.Sprintf("%s/%d", api.SubjectRoute, subject_id),
			payload:  GenerateRequestPayloadMap[domain.Subject]([]string{"first_name"}, &domain.Subject{ID: 1, FirstName: "John"}),
			params: map[string]string{
				"id": fmt.Sprintf("%d", subject_id),
			},
			expectedResults: map[string]interface{}{"first_name": "John"},
		},
		{
			endpoint: fmt.Sprintf("%s/%d", api.SubjectRoute, subject_id),
			payload:  GenerateRequestPayloadMap[domain.Subject]([]string{"last_name"}, &domain.Subject{ID: 1, LastName: "Smith"}),
			params: map[string]string{
				"id": fmt.Sprintf("%d", subject_id),
			},
			expectedResults: map[string]interface{}{"last_name": "Smith"},
		},
		{
			endpoint: fmt.Sprintf("%s/%d", api.SubjectRoute, subject_id),
			payload:  GenerateRequestPayloadMap[domain.Subject]([]string{"middle_name"}, &domain.Subject{ID: 1, MiddleName: "Longo"}),
			params: map[string]string{
				"id": fmt.Sprintf("%d", subject_id),
			},
			expectedResults: map[string]interface{}{"middle_name": "Longo"},
		},
	}

	// Generate/Send concurrent requests
	for i := 0; i < len(requests); i++ {
		wg.Add(1)

		headers := map[string]string{
			"X_aduser": adUsers[i%len(adUsers)],
			"is_test":  "false",
		}

		request := requests[i]

		req := GenerateRequestV2(request.endpoint, "PATCH", request.payload, request.params, headers, t)

		go sendConcurrentRequest(req, request.expectedResults, t, &wg)
	}

	// Block until all requests have finished
	wg.Wait()
}
