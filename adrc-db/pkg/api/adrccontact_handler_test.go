package api_test

import (
	"database/sql"
	"fmt"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestAddendumHandler_GetAdrccontact(t *testing.T) {
	client := db.NewAdrccontactClient(testMgr.dbClient)
	handler := api.NewAdrccontactHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "OK_1",
			id:       1,
			expected: map[string]interface{}{"id": int64(1), "adrc_long_id": domain.NewNullInt64(8352)},
			wantErr:  false,
		},
		{
			name:     "OK_4",
			id:       4,
			expected: map[string]interface{}{"id": int64(4), "adrc_long_id": domain.NewNullInt64(4)},
			wantErr:  false,
		},
		{
			name:     "OK_13552",
			id:       13552,
			expected: map[string]interface{}{"id": int64(13552), "adrc_long_id": domain.NullInt64{NullInt64: sql.NullInt64{Int64: 0, Valid: false}}},
			wantErr:  false,
		},
		{
			name:     "EMPTY_0",
			id:       0,
			expected: map[string]interface{}{},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			emptyPayload := map[string]interface{}{}
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.AdrccontactRoute, "GET", emptyPayload, params, t)
			handler.GetAdrccontact(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.Adrccontact](res, tc.expected, tc.wantErr, t)
		})
	}
}
