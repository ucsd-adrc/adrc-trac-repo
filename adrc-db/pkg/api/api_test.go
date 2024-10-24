package api_test

import (
	"fmt"
	"net/http/httptest"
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
