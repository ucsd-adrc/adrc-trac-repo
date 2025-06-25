package api_test

import (
	"context"
	"fmt"
	"io"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestQueryByIdHandler_GetSubjectReferredLabCount(t *testing.T) {
	type T = domain.QrySubjectReferredLabCount
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		id             int64
		expectedFields map[string]interface{}
		wantErr        bool
		wantEmpty      bool
	}{
		{
			name:           "GET id 1",
			id:             1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
			wantEmpty:      true,
		},
		{
			name:           "GET id 39",
			id:             39,
			expectedFields: map[string]interface{}{"subject_id": int64(39)},
			wantErr:        false,
			wantEmpty:      false,
		},
		{
			name:           "GET id 624",
			id:             624,
			expectedFields: map[string]interface{}{"subject_id": int64(624)},
			wantErr:        false,
			wantEmpty:      false,
		},
		{
			name:           "GET id 0 (empty)",
			id:             0,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
			wantEmpty:      false,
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

			ValidateHandlerResponseV4[T](res, tc.expectedFields, tc.wantErr, tc.wantEmpty, t)
		})
	}
}

func TestQueryByIdHandler_GetOldPendingProtocols(t *testing.T) {
	type T = domain.QryOldPendingProtocols
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		id             int64
		expectedFields map[string]interface{}
		wantErr        bool
		wantEmpty      bool
	}{
		{
			name:           "GET id 1",
			id:             1,
			expectedFields: map[string]interface{}{"subject_id": int64(1)},
			wantErr:        false,
			wantEmpty:      true,
		},
		{
			name:           "GET id 39",
			id:             39,
			expectedFields: map[string]interface{}{"subject_id": int64(39)},
			wantErr:        false,
			wantEmpty:      true,
		},
		{
			name:           "GET id 624",
			id:             624,
			expectedFields: map[string]interface{}{"subject_id": int64(624)},
			wantErr:        false,
			wantEmpty:      true,
		},
		{
			name:           "GET id 0 (empty)",
			id:             0,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
			wantEmpty:      false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			emptyPayload := map[string]interface{}{}
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.QueryOldPendingProtocols, "GET", emptyPayload, params, t)
			handler.GetQueryById(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV4[T](res, tc.expectedFields, tc.wantErr, tc.wantEmpty, t)
		})
	}
}

func TestQueryByIdAndYrInStudyHandler_GetNursingLabels(t *testing.T) {
	type T = domain.QryNursingLabel
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		id             int64
		yr_in_study    int64
		expectedFields map[string]interface{}
		wantErr        bool
		wantEmpty      bool
	}{
		{
			name:           "GET id 1 yr_in_study 1",
			id:             1,
			yr_in_study:    1,
			expectedFields: map[string]interface{}{"subject_id": int64(1), "yr_in_study": domain.NewNullInt64(1)},
			wantErr:        false,
			wantEmpty:      false,
		},
		{
			name:           "GET id 1 yr_in_study 2",
			id:             1,
			yr_in_study:    2,
			expectedFields: map[string]interface{}{"subject_id": int64(1), "yr_in_study": domain.NewNullInt64(2)},
			wantErr:        false,
			wantEmpty:      false,
		},
		{
			name:           "GET id 0 (empty)",
			id:             0,
			yr_in_study:    0,
			expectedFields: map[string]interface{}{},
			wantErr:        false,
			wantEmpty:      false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			rec := httptest.NewRecorder()
			req := AddChiUrlParams(httptest.NewRequest("GET", fmt.Sprintf("%s/%d/?yrInStudy=%d", api.QueryNursingLabel, tc.id, tc.yr_in_study), nil), map[string]string{"id": fmt.Sprintf("%d", tc.id)})
			handler.GetQueryByIdAndYrInStudy(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV4[T](res, tc.expectedFields, tc.wantErr, tc.wantEmpty, t)
		})
	}
}

func TestQueryAllHandler_GetSubjectReferredLabCount(t *testing.T) {
	type T = domain.QrySubjectReferredLabCount
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	t.Run("GET ALL", func(t *testing.T) {
		emptyPayload := map[string]interface{}{}
		emptyParams := map[string]string{}
		rec := httptest.NewRecorder()
		req := GenerateRequest(api.QuerySubjectReferredLabCountRoute, "GET", emptyPayload, emptyParams, t)
		handler.GetQueryById(rec, req)

		res := rec.Result()
		defer res.Body.Close()

		var emptyExpectedMap = map[string]interface{}{}
		ValidateHandlerResponseV3[T](res, emptyExpectedMap, false, t)
	})
}

func TestQueryHandler_GetSchedulingBeata(t *testing.T) {
	type T = domain.QrySchedulingBeata
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET All",
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			rec := httptest.NewRecorder()
			req := GenerateGetRequest(0, 0, t)
			handler.GetQuery(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[T](res, tc.expectedFields, tc.wantErr, t)
		})
	}
}

func TestQueryHandler_GetBeataAlgorithm(t *testing.T) {
	type T = domain.QryBeataAlgorithm
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET All",
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			rec := httptest.NewRecorder()
			req := GenerateGetRequest(0, 0, t)
			handler.GetQuery(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[T](res, tc.expectedFields, tc.wantErr, t)
		})
	}
}

func TestQueryHandler_GetConsentAutopsy(t *testing.T) {
	type T = domain.QryConsentAutopsy
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET All",
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			rec := httptest.NewRecorder()
			req := GenerateGetRequest(0, 0, t)
			handler.GetQuery(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[T](res, tc.expectedFields, tc.wantErr, t)
		})
	}
}

func TestQueryHandler_GetSubjectLabLP(t *testing.T) {
	type T = domain.QrySubjectLabLP
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET All",
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			rec := httptest.NewRecorder()
			req := GenerateGetRequest(0, 0, t)
			handler.GetQuery(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[T](res, tc.expectedFields, tc.wantErr, t)
		})
	}
}

func TestQueryHandler_GetSubjectLabMri(t *testing.T) {
	type T = domain.QrySubjectLabMri
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET All",
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			rec := httptest.NewRecorder()
			req := GenerateGetRequest(0, 0, t)
			handler.GetQuery(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[T](res, tc.expectedFields, tc.wantErr, t)
		})
	}
}

func TestQueryHandler_GetSubjectLabPet(t *testing.T) {
	type T = domain.QrySubjectLabPet
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	tests := []struct {
		name           string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET All",
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			rec := httptest.NewRecorder()
			req := GenerateGetRequest(0, 0, t)
			handler.GetQuery(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[T](res, tc.expectedFields, tc.wantErr, t)
		})
	}
}

func TestQueryHandler_GetCSVQryMailingList(t *testing.T) {
	type T = domain.QryMailingList
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	t.Run("GET CSV", func(t *testing.T) {
		rec := httptest.NewRecorder()
		ctx := context.WithValue(context.Background(), "queryType", "mailingList")
		req := httptest.NewRequestWithContext(ctx, "GET", api.QueryMailingList, nil)
		req.Header.Set("Content-Type", "text/csv")
		handler.GetQuery(rec, req)

		res := rec.Result()
		defer res.Body.Close()

		var data []byte
		data, err := io.ReadAll(res.Body)
		if err != nil {
			t.Errorf("unexpected error while reading response body, got: %v", err)
		}

		fmt.Println(string(data))
	})
}

func TestQueryHandler_GetCSVQryCgReferralInfo1(t *testing.T) {
	type T = domain.QryCgReferralInfo1
	client := db.NewQueryClient[T](testMgr.dbClient)
	handler := api.NewQueryHandler[T](client, testMgr.v)

	t.Run("GET CSV", func(t *testing.T) {
		rec := httptest.NewRecorder()
		ctx := context.WithValue(context.Background(), "queryType", "referrals")
		req := httptest.NewRequestWithContext(ctx, "GET", api.QueryCgReferralInfo1, nil)
		req.Header.Set("Content-Type", "text/csv")
		handler.GetQuery(rec, req)

		res := rec.Result()
		defer res.Body.Close()

		var data []byte
		data, err := io.ReadAll(res.Body)
		if err != nil {
			t.Errorf("unexpected error while reading response body, got: %v", err)
		}

		fmt.Println(string(data))
	})
}
