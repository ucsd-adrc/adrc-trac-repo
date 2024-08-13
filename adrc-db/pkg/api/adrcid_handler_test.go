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

func generateExpectedAdrcidBody(client domain.AdrcidAccessor, subjectID int64, t *testing.T) string {
	adrcid, err := client.ReadBySubjectID(subjectID)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetAdrcidRenderer(adrcid))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestAdrcidHandler_GetAdrcid(t *testing.T) {
	client := db.NewAdrcidClient(testMgr.dbClient)
	handler := api.NewAdrcidHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/adrcid/1", nil), map[string]string{
				"subject_id": "1",
			}),
			expectedBody:   generateExpectedAdrcidBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/adrcid/2", nil), map[string]string{
				"subject_id": "2",
			}),
			expectedBody:   generateExpectedAdrcidBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/adrcid/0", nil), map[string]string{
				"subject_id": "0",
			}),
			expectedBody:   generateExpectedAdrcidBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetAdrcid(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestAdrcidHandler_PatchAdrcid(t *testing.T) {
	client := db.NewAdrcidClient(testMgr.dbClient)
	handler := api.NewAdrcidHandler(client, testMgr.v)

	tx := testMgr.dbClient.DB().MustBegin()
	query := `select setval('seq_non_hispanic_adrcid', 3909, false)`
	namedStmt, err := tx.PrepareNamed(query)

	if err != nil {
		t.Errorf("adrcidClient.Update UpdateStatement error: %s", err)
		return
	}

	if _, err := namedStmt.Exec(domain.Adrcid{}); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			t.Errorf("adrcidClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			return
		}
		t.Errorf("adrcidClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		return
	}

	if commitErr := tx.Commit(); commitErr != nil {
		t.Errorf("UPDATE failure on adrcid! Unable to complete transactions, error: %s", commitErr)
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
			name:     "[1 adrcid update check] id:2 (adrcid => 3909): success",
			id:       2,
			seq:      "non_hispanic_adrcid",
			payload:  map[string]interface{}{"subject_id": 1},
			expected: map[string]interface{}{"adrcid": int64(3909)},
			wantErr:  false,
		},
		{
			// Known to fail inconsistently
			name:     "[1 idempotency check] id:2 (adrcid => 3910): success",
			id:       2,
			seq:      "non_hispanic_adrcid",
			payload:  map[string]interface{}{"subject_id": 1},
			expected: map[string]interface{}{"adrcid": int64(3910)},
			wantErr:  false,
		},
		{
			name:     "[2 check invalid id] id:0 (adrcid => 3909): err no rows",
			id:       0,
			seq:      "non_hispanic_adrcid",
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
			req := GenerateRequest(fmt.Sprintf("%s/?queryBy=%s", api.AdrcidRoute, tc.seq), "PATCH", tc.payload, params, t)
			handler.PatchAdrcid(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.Adrcid](res, tc.expected, tc.wantErr, t)
		})
	}
}
