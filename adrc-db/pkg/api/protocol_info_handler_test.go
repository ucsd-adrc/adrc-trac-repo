package api_test

import (
	"database/sql"
	"fmt"
	"net/http/httptest"
	"strconv"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestProtocolInfoHandler_Get(t *testing.T) {
	client := db.NewProtocolInfoClient(testMgr.dbClient)
	handler := api.NewProtocolInfoHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "GET by id 1",
			id:       1,
			expected: map[string]interface{}{"id": 1},
			wantErr:  false,
		},
		{
			name:     "GET by id 13",
			id:       13,
			expected: map[string]interface{}{"id": 13},
			wantErr:  false,
		},
		{
			name:     "GET by id 27",
			id:       27,
			expected: map[string]interface{}{"id": 27, "require_mri": domain.NewNullBool(true)},
			wantErr:  false,
		},
		{
			name:     "GET by id 2",
			id:       2,
			expected: map[string]interface{}{"id": 2},
			wantErr:  false,
		},
		{
			name:     "GET by id 0 (non-exist --> returns default)",
			id:       0,
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.ProtocolInfoRoute, "GET", nil, params, t)

			// Execute request
			handler.GetProtocolInfo(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.ProtocolInfo](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestProtocolInfoHandler_Patch(t *testing.T) {
	client := db.NewProtocolInfoClient(testMgr.dbClient)
	handler := api.NewProtocolInfoHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 bool update check] id:1 (adrc_enroll_is_necessary => True): success",
			id:       1,
			payload:  map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(true)},
			expected: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(true)},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (adrc_enroll_is_necessary => True): success",
			id:       1,
			payload:  map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(true)},
			expected: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(true)},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (adrc_enroll_is_necessary => False): success",
			id:       1,
			payload:  map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(false)},
			expected: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(false)},
			wantErr:  false,
		},
		{
			name:     "[2 date update check] id:1 (funding_start_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"funding_start_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"funding_start_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (funding_start_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"funding_start_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"funding_start_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (funding_start_date => Null): success",
			id:       1,
			payload:  map[string]interface{}{"funding_start_date": domain.NullDate{}},
			expected: map[string]interface{}{"funding_start_date": domain.NullDate{}},
			wantErr:  false,
		},
		{
			name:     "[3 text update check] id:1 (require_other_note => \"test text change\"): success",
			id:       1,
			payload:  map[string]interface{}{"require_other_note": "test text change"},
			expected: map[string]interface{}{"require_other_note": "test text change"},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (require_other_note => \"test text change\"): success",
			id:       1,
			payload:  map[string]interface{}{"require_other_note": "test text change"},
			expected: map[string]interface{}{"require_other_note": "test text change"},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (require_other_note => Null): success",
			id:       1,
			payload:  map[string]interface{}{"require_other_note": ""},
			expected: map[string]interface{}{"require_other_note": ""},
			wantErr:  false,
		},
		{
			name:     "[4 fkey id update check] id:1 (primary_contact_staff_id => 3): success",
			id:       1,
			payload:  map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(3)},
			expected: map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(3)},
			wantErr:  false,
		},
		{
			name:     "[4 idempotency check] id:1 (primary_contact_staff_id => 3): success",
			id:       1,
			payload:  map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(3)},
			expected: map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(3)},
			wantErr:  false,
		},
		{
			name:     "[4 cleanup \\ reset] id:1 (primary_contact_staff_id => 1): success",
			id:       1,
			payload:  map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(1)},
			expected: map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(1)},
			wantErr:  false,
		},
		{
			name:     "[5 check invalid id] id:0 (adrc_enroll_is_necessary => True): err no rows",
			id:       0,
			payload:  map[string]interface{}{"adrc_enroll_is_necessary": nil},
			expected: map[string]interface{}{"adrc_enroll_is_necessary": nil},
			wantErr:  true,
		},
		{
			name:     "[6 check invalid fkey id] id:1 (primary_contact_staff_id => 1000): err",
			id:       1,
			payload:  map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(1000)},
			expected: map[string]interface{}{"primary_contact_staff_id": domain.NewNullInt64(1000)},
			wantErr:  true,
		},
		{
			name:     "[7 bool int conv check] id:1 (adrc_enroll_is_necessary => 1): success",
			id:       1,
			payload:  map[string]interface{}{"adrc_enroll_is_necessary": 1},
			expected: map[string]interface{}{"adrc_enroll_is_necessary": domain.NewNullBool(true)},
			wantErr:  false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.ProtocolInfoRoute, "PATCH", tc.payload, params, t)
			handler.PatchProtocolInfo(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.ProtocolInfo](res, tc.expected, tc.wantErr, t)
		})
	}

}
