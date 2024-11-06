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

func validateChangelog(t *testing.T, adUser string, expOperation string, expectedResult map[string]interface{}, isTest bool) {
	// setup using params and global test manager
	schema := "adrc"
	if isTest {
		schema = "test"
	}
	db := testMgr.dbClient.DB()

	// Iterate through expected results
	for field, expValue := range expectedResult {
		// Check changelog for the most recent update to the expected field
		query := fmt.Sprintf(`
			SELECT * FROM %s.tbl_changelog
			WHERE username = $1
			AND operation = '%s'
			AND field_name = $2
			ORDER BY id DESC LIMIT 1
		`, schema, expOperation)

		// Run the query to check the change log
		var (
			id        int
			timestamp string
			username  string
			tableID   int
			tableName string
			fieldName string
			operation string
			oldValue  domain.NullString
			newValue  string
		)

		err := db.QueryRow(query, adUser, field).Scan(&id, &timestamp, &username, &tableID, &tableName, &fieldName, &operation, &oldValue, &newValue)
		if err != nil {
			t.Errorf("Failed to query changelog for user %s: %v", adUser, err)
			continue
		}

		// Check if the correct field has been updated
		if fieldName != field {
			t.Errorf("Expected field_name '%s', but got '%s'", field, fieldName)
		}
		if expOperation != operation {
			t.Errorf("Expected operation '%s', but got '%s'", expOperation, operation)
		}
		if expValue != fmt.Sprintf("%v", newValue) {
			t.Errorf("Expected new_value '%v', but got '%v'", expValue, newValue)
		}
	}
}

func Test_ConcurrentUpdateLogging_GetSubjectRoute(t *testing.T) {
	// Setup concurrency
	var wg sync.WaitGroup

	// Toggle adrc/test schema
	is_test := true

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
			"is_test":  fmt.Sprintf("%t", is_test),
		}

		request := requests[i]

		req := GenerateRequestV2(request.endpoint, "PATCH", request.payload, request.params, headers, t)

		go sendConcurrentRequest(req, request.expectedResults, t, &wg)
	}

	// Block until all requests have finished
	wg.Wait()

	// validate logging for each user w/ expected results
	for i := 0; i < len(requests); i++ {
		request := requests[i]
		adUser := adUsers[i%len(adUsers)]
		validateChangelog(t, adUser, "U", request.expectedResults, is_test)
	}
}

func Test_Logging_PostRecruitmentRoute(t *testing.T) {
	// Toggle adrc/test schema
	is_test := true

	// Setup requests
	adUsers := []string{"e1flastname", "e2flastname"}
	requests := []struct {
		endpoint        string
		payload         map[string]interface{}
		params          map[string]string
		expectedResults map[string]interface{}
	}{
		{
			endpoint:        api.RecruitmentInfoRoute,
			payload:         GenerateRequestPayloadMap[domain.RecruitmentInfo]([]string{"subject_id", "referral_source_combo"}, &domain.RecruitmentInfo{SubjectID: 1, ReferralSourceCombo: "Other"}),
			params:          map[string]string{},
			expectedResults: map[string]interface{}{"subject_id": 1},
		},
		{
			endpoint:        api.RecruitmentInfoRoute,
			payload:         GenerateRequestPayloadMap[domain.RecruitmentInfo]([]string{"subject_id", "referral_source_combo"}, &domain.RecruitmentInfo{SubjectID: 12, ReferralSourceCombo: "Other"}),
			params:          map[string]string{},
			expectedResults: map[string]interface{}{"subject_id": 12},
		},
		{
			endpoint:        api.RecruitmentInfoRoute,
			payload:         GenerateRequestPayloadMap[domain.RecruitmentInfo]([]string{"subject_id", "referral_source_combo"}, &domain.RecruitmentInfo{SubjectID: 26, ReferralSourceCombo: "Other"}),
			params:          map[string]string{},
			expectedResults: map[string]interface{}{"subject_id": 26},
		},
	}

	// Generate/Send requests
	for i := 0; i < len(requests); i++ {
		headers := map[string]string{
			"X_aduser": adUsers[i%len(adUsers)],
			"is_test":  fmt.Sprintf("%t", is_test),
		}

		request := requests[i]

		req := GenerateRequestV2(request.endpoint, "POST", request.payload, request.params, headers, t)

		rec := httptest.NewRecorder()
		testMgr.r.ServeHTTP(rec, req)

		res := rec.Result()
		defer res.Body.Close()
	}

	// validate logging for each user w/ expected results
	for i := 0; i < len(requests); i++ {
		request := requests[i]
		adUser := adUsers[i%len(adUsers)]
		validateChangelog(t, adUser, "I", request.expectedResults, is_test)
	}
}
