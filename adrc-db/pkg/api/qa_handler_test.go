package api_test

import (
	"fmt"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestQueryByIdHandler_GetSubjectRequiredLabRecords(t *testing.T) {
	type T = domain.QrySubjectRequiredLabRecords
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		id             int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET id 1",
			id:             1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
		},
		{
			name:           "GET id 2",
			id:             2,
			expectedFields: map[string]interface{}{"subject_id": int64(2)},
			wantErr:        false,
		},
		{
			name:           "GET id 0 (empty)",
			id:             0,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			emptyPayload := map[string]interface{}{}
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.QuerySubjectRequiredLabRecordsRoute, "GET", emptyPayload, params, t)
			handler.GetQueryById(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[T](res, tc.expectedFields, tc.wantErr, t)
		})
	}
}

func TestQueryByIdHandler_GetSubjectReferredLabCounts(t *testing.T) {
	type T = domain.QrySubjectReferredLabCounts
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		id             int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET id 1",
			id:             1,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
		{
			name:           "GET id 2",
			id:             2,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
		{
			name:           "GET id 0 (empty)",
			id:             0,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			emptyPayload := map[string]interface{}{}
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.QuerySubjectReferredLabCountRoute, "GET", emptyPayload, params, t)
			handler.GetQueryById(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[T](res, tc.expectedFields, tc.wantErr, t)
		})
	}
}

func TestQueryHandler_GetSchedulingBeata(t *testing.T) {
	type T = domain.QrySchedulingBeata
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name string
		//id             int64
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name: "GET All",
			//id:             1,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			//emptyPayload := map[string]interface{}{}
			/*params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}*/
			rec := httptest.NewRecorder()
			req := GenerateGetRequest(0, 0, t)
			handler.GetQuery(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[T](res, tc.expectedFields, tc.wantErr, t)
		})
	}
}
