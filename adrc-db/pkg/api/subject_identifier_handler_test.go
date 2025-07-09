package api_test

import (
	"encoding/json"
	"fmt"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedSubjectIdentifierBody(client domain.SubjectIdentifierAccessor, subjectID int64, t *testing.T) string {
	subjectIdentifier, err := client.ReadBySubjectID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetSubjectIdentifierRenderer(subjectIdentifier))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestSubjectIdentifierHandler_GetSubjectIdentifier(t *testing.T) {
	client := db.NewSubjectIdentifierClient(testMgr.dbClient)
	handler := api.NewSubjectIdentifierHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_identifier/1", nil), map[string]string{
				"subject_id": "1",
			}),
			expectedBody:   generateExpectedSubjectIdentifierBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_identifier/2", nil), map[string]string{
				"subject_id": "2",
			}),
			expectedBody:   generateExpectedSubjectIdentifierBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_identifier/0", nil), map[string]string{
				"subject_id": "0",
			}),
			expectedBody:   generateExpectedSubjectIdentifierBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectIdentifier(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectIdentifierHandler_PatchSubjectIdentifier(t *testing.T) {
	client := db.NewSubjectIdentifierClient(testMgr.dbClient)
	handler := api.NewSubjectIdentifierHandler(client, testMgr.v)

	tx := testMgr.dbClient.DB().MustBegin()
	query := `select setval('seq_non_hispanic_adrc_long_id', 3909, false)`
	namedStmt, err := tx.PrepareNamed(query)

	if err != nil {
		t.Errorf("subjectIdentifierClient.Update UpdateStatement error: %s", err)
		return
	}

	if _, err := namedStmt.Exec(domain.SubjectIdentifier{}); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			t.Errorf("subjectIdentifierClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			return
		}
		t.Errorf("subjectIdentifierClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		return
	}

	if commitErr := tx.Commit(); commitErr != nil {
		t.Errorf("UPDATE failure on subjectIdentifier! Unable to complete transactions, error: %s", commitErr)
		return
	}

	tests := []struct {
		name     string
		id       int64
		seq      string
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 adrc_long_id update check] id:2 (adrc_long_id => 3909): success",
			id:       2,
			seq:      "non_hispanic_adrc_long_id",
			payload:  map[string]interface{}{"subject_id": 2},
			expected: map[string]interface{}{"adrc_long_id": domain.NewNullInt64(int64(3909))},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:2 (adrc_long_id => 3910): success",
			id:       2,
			seq:      "non_hispanic_adrc_long_id",
			payload:  map[string]interface{}{"subject_id": 2},
			expected: map[string]interface{}{"adrc_long_id": domain.NewNullInt64(int64(3910))},
			wantErr:  false,
		},
		{
			name:     "[2 check invalid id] id:0 (adrc_long_id => 3909): err no rows",
			id:       0,
			seq:      "non_hispanic_adrc_long_id",
			payload:  map[string]interface{}{"subject_id": 0},
			expected: map[string]interface{}{},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"subject_id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(fmt.Sprintf("%s/?queryBy=%s", api.SubjectIdentifierRoute, tc.seq), "PATCH", tc.payload, params, t)
			handler.PatchSubjectIdentifier(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectIdentifier](res, tc.expected, tc.wantErr, t)
		})
	}
}
