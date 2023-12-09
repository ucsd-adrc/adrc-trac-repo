package api_test

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"io"
	"net/http/httptest"
	"reflect"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedRecruitmentInfoBody(client domain.RecruitmentInfoAccessor, subjectID int64, t *testing.T) string {
	recruitmentInfo, err := client.ReadBySubjectID(subjectID)
	if err != nil && err != sql.ErrNoRows {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	data := []domain.RecruitmentInfo{}
	if err != sql.ErrNoRows {
		data = recruitmentInfo
	}

	response, err := json.Marshal(domain.GetRecruitmentInfoRenderer(data))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestRecruitmentInfoHandler_GetRecruitmentInfo(t *testing.T) {
	client := db.NewRecruitmentInfoClient(testMgr.dbClient)
	handler := api.NewRecruitmentInfoHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name: "OK_1",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_recruitment/1", nil), map[string]string{
				"subject_id": "1",
			}),
			expectedBody:   generateExpectedRecruitmentInfoBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_2",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_recruitment/2", nil), map[string]string{
				"subject_id": "2",
			}),
			expectedBody:   generateExpectedRecruitmentInfoBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name: "OK_EMPTY_0",
			rec:  httptest.NewRecorder(),
			req: AddChiUrlParams(httptest.NewRequest("GET", "/subject_recruitment/0", nil), map[string]string{
				"subject_id": "0",
			}),
			expectedBody:   generateExpectedRecruitmentInfoBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetRecruitmentInfo(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestRecruitmentInfoHandler_PostRecruitmentInfo(t *testing.T) {
	client := db.NewRecruitmentInfoClient(testMgr.dbClient)
	handler := api.NewRecruitmentInfoHandler(client, testMgr.v)

	tests := []struct {
		name            string
		id              int64
		recruitmentInfo domain.RecruitmentInfo
		payload         map[string]interface{}
		wantErr         bool
	}{
		{
			name:            "[bool upload check] id:2 (exclude_all_protocols => True): success",
			id:              2,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeAll: true},
			payload:         map[string]interface{}{"subject_id": 2, "exclude_all_protocols": true},
			wantErr:         false,
		},
		{
			name:            "[date upload check] id:2 (exclude_all_date => TestDate): success",
			id:              2,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			payload:         map[string]interface{}{"subject_id": 2, "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[text upload check] id:2 (exclude_all_reason => \"test text change\"): success",
			id:              2,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsReason: "test text change"},
			payload:         map[string]interface{}{"subject_id": 2, "exclude_all_reason": "test text change"},
			wantErr:         false,
		},
		{
			name:            "[fkey id upload check] id:2 (referral_source_id => 3): success",
			id:              2,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 3},
			payload:         map[string]interface{}{"subject_id": 2, "referral_source_id": 3},
			wantErr:         false,
		},
		{
			name:            "[check invalid fkey id] id:2 (referral_source_id => 100): err",
			id:              2,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 200},
			payload:         map[string]interface{}{"subject_id": 2, "referral_source_id": 200},
			wantErr:         true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"subject_id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.RecruitmentInfoRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_recruitment"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			handler.PostRecruitmentInfo(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			// Validate HTTP repsonse headers first
			if !reflect.DeepEqual(res.Header, jsonHeader) {
				t.Errorf("expected header: %s\ngot: %s", jsonHeader, res.Header)
			}

			// Attempt to read response body
			var data []byte
			data, err := io.ReadAll(res.Body)
			if err != nil {
				t.Errorf("unexpected error while reading response body, got: %v", err)
			}

			// handle errors first
			if res.StatusCode != 200 && res.StatusCode != 201 {
				var errMsg struct {
					Status string
					Error  string
				}
				parseErrMsgErr := json.Unmarshal(data, &errMsg)
				if (parseErrMsgErr == nil) != tc.wantErr {
					t.Errorf("expected error: %t, got: %v", tc.wantErr, errMsg)
				}

				return
			}

			var postResponse struct {
				Id int64
			}
			if parseErr := json.Unmarshal(data, &postResponse); parseErr != nil {
				t.Errorf("unexpected error while parsing json body, got: %v", parseErr)
			}

			if postResponse.Id != expectedId {
				t.Errorf("expected id: %v, got: %v", expectedId, postResponse.Id)
			}

			// cleanup afterwards
			if err := client.DeleteByID(postResponse.Id); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}

func TestRecruitmentInfoHandler_PatchRecruitmentInfo(t *testing.T) {
	client := db.NewRecruitmentInfoClient(testMgr.dbClient)
	handler := api.NewRecruitmentInfoHandler(client, testMgr.v)

	tests := []struct {
		name            string
		id              int64
		recruitmentInfo domain.RecruitmentInfo
		payload         map[string]interface{}
		wantErr         bool
	}{
		{
			name:            "[1 bool update check] id:1 (exclude_all_protocols => True): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeAll: true},
			payload:         map[string]interface{}{"exclude_all_protocols": true},
			wantErr:         false,
		},
		{
			name:            "[1 idempotency check] id:1 (exclude_all_protocols => True): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeAll: true},
			payload:         map[string]interface{}{"exclude_all_protocols": true},
			wantErr:         false,
		},
		{
			name:            "[1 cleanup \\ reset] id:1 (exclude_all_protocols => False): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeAll: false},
			payload:         map[string]interface{}{"exclude_all_protocols": false},
			wantErr:         false,
		},
		{
			name:            "[2 date update check] id:1 (exclude_all_date => TestDate): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			payload:         map[string]interface{}{"exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[2 idempotency check] id:1 (exclude_all_date => TestDate): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsDate: domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			payload:         map[string]interface{}{"exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:         false,
		},
		{
			name:            "[2 cleanup \\ reset] id:1 (exclude_all_date => Null): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsDate: domain.NullDate{}},
			payload:         map[string]interface{}{"exclude_all_date": domain.NullDate{}},
			wantErr:         false,
		},
		{
			name:            "[3 text update check] id:1 (exclude_all_reason => \"test text change\"): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsReason: "test text change"},
			payload:         map[string]interface{}{"exclude_all_reason": "test text change"},
			wantErr:         false,
		},
		{
			name:            "[3 idempotency check] id:1 (exclude_all_reason => \"test text change\"): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsReason: "test text change"},
			payload:         map[string]interface{}{"exclude_all_reason": "test text change"},
			wantErr:         false,
		},
		{
			name:            "[3 cleanup \\ reset] id:1 (exclude_all_reason => Null): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeProtocolsReason: ""},
			payload:         map[string]interface{}{"exclude_all_reason": ""},
			wantErr:         false,
		},
		{
			name:            "[4 fkey id update check] id:1 (referral_source_id => 3): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 3},
			payload:         map[string]interface{}{"referral_source_id": 3},
			wantErr:         false,
		},
		{
			name:            "[4 idempotency check] id:1 (referral_source_id => 3): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 3},
			payload:         map[string]interface{}{"referral_source_id": 3},
			wantErr:         false,
		},
		{
			name:            "[4 cleanup \\ reset] id:1 (referral_source_id => 1): success",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 1},
			payload:         map[string]interface{}{"referral_source_id": 1},
			wantErr:         false,
		},
		{
			name:            "[5 check invalid id] id:0 (exclude_all_protocols => True): err no rows",
			id:              0,
			recruitmentInfo: domain.RecruitmentInfo{ExcludeAll: true},
			payload:         map[string]interface{}{"exclude_all_protocols": nil},
			wantErr:         true,
		},
		{
			name:            "[6 check invalid fkey id] id:1 (referral_source_id => 100): err",
			id:              1,
			recruitmentInfo: domain.RecruitmentInfo{ReferralSourceID: 100},
			payload:         map[string]interface{}{"referral_source_id": 100},
			wantErr:         true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.RecruitmentInfoRoute, "PATCH", tc.payload, params, t)
			handler.PatchRecruitmentInfo(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.RecruitmentInfo](res, tc.payload, tc.wantErr, t)
		})
	}
}
