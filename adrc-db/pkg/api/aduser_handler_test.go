package api_test

import (
	"fmt"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestAduserHandler_GetAduser(t *testing.T) {
	client := db.NewAduserClient(testMgr.dbClient)
	handler := api.NewAduserHandler(client, testMgr.v)

	tests := []struct {
		name     string
		username string
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "OK_Jo",
			username: "Jo",
			expected: map[string]interface{}{"aduser": "Jo", "auth_level": domain.NewNullString("admin"), "authorized_protocol_ids": domain.NewNullIntArr([]int64{1, 2, 3})},
			wantErr:  false,
		},
		{
			name:     "OK_Jonathan",
			username: "Jonathan",
			expected: map[string]interface{}{"aduser": "Jonathan", "auth_level": domain.NewNullString(""), "authorized_protocol_ids": domain.NewNullIntArr([]int64{5})},
			wantErr:  false,
		},
		{
			name:     "OK_somemail",
			username: "somemail",
			expected: map[string]interface{}{"aduser": "somemail", "auth_level": domain.NewNullString("staff"), "authorized_protocol_ids": domain.NullIntArr{Arr: []int64{}, Valid: false}},
			wantErr:  false,
		},
		{
			name:     "EMPTY__",
			username: "",
			expected: map[string]interface{}{},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			emptyPayload := map[string]interface{}{}
			params := map[string]string{}
			rec := httptest.NewRecorder()
			req := GenerateRequest(fmt.Sprintf("%s/?user=%s", api.AduserRoute, tc.username), "GET", emptyPayload, params, t)
			handler.GetAduser(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.Aduser](res, tc.expected, tc.wantErr, t)
		})
	}
}
