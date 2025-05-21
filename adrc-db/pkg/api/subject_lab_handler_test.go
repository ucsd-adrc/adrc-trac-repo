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

func TestSubjectLabMriHandler_Get(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabMri](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabMri](client, testMgr.v)

	tests := []struct {
		name       string
		subject_id int64
		payload    map[string]interface{}
		expected   map[string]interface{}
		wantErr    bool
	}{
		{
			name:       "GET by subject_id 1",
			subject_id: 1,
			expected:   map[string]interface{}{"subject_id": int64(1)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 27",
			subject_id: 27,
			expected:   map[string]interface{}{"subject_id": int64(27)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 39",
			subject_id: 39,
			expected:   map[string]interface{}{"subject_id": int64(39)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 139",
			subject_id: 139,
			expected:   map[string]interface{}{"subject_id": int64(139)},
			wantErr:    false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(int(tc.subject_id)),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabMriRoute, "GET", nil, params, t)

			// Execute request
			handler.GetSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.SubjectLabMri](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabLpHandler_Get(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabLp](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabLp](client, testMgr.v)

	tests := []struct {
		name       string
		subject_id int64
		payload    map[string]interface{}
		expected   map[string]interface{}
		wantErr    bool
	}{
		{
			name:       "GET by subject_id 1",
			subject_id: 1,
			expected:   map[string]interface{}{"subject_id": int64(1)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 39",
			subject_id: 39,
			expected:   map[string]interface{}{"subject_id": int64(39)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 624",
			subject_id: 624,
			expected:   map[string]interface{}{"subject_id": int64(624)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 825",
			subject_id: 825,
			expected:   map[string]interface{}{"subject_id": int64(825)},
			wantErr:    false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(int(tc.subject_id)),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabLpRoute, "GET", nil, params, t)

			// Execute request
			handler.GetSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.SubjectLabLp](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabPetHandler_Get(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabPet](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabPet](client, testMgr.v)

	tests := []struct {
		name       string
		subject_id int64
		payload    map[string]interface{}
		expected   map[string]interface{}
		wantErr    bool
	}{
		{
			name:       "GET by subject_id 1",
			subject_id: 1,
			expected:   map[string]interface{}{"subject_id": int64(1)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 624",
			subject_id: 624,
			expected:   map[string]interface{}{"subject_id": int64(624)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 5053",
			subject_id: 5053,
			expected:   map[string]interface{}{"subject_id": int64(5053)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 7050",
			subject_id: 7050,
			expected:   map[string]interface{}{"subject_id": int64(7050)},
			wantErr:    false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(int(tc.subject_id)),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabPetRoute, "GET", nil, params, t)

			// Execute request
			handler.GetSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.SubjectLabPet](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabPwvHandler_Get(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabPwv](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabPwv](client, testMgr.v)

	tests := []struct {
		name       string
		subject_id int64
		payload    map[string]interface{}
		expected   map[string]interface{}
		wantErr    bool
	}{
		{
			name:       "GET by subject_id 1",
			subject_id: 1,
			expected:   map[string]interface{}{"subject_id": int64(1)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 624",
			subject_id: 624,
			expected:   map[string]interface{}{"subject_id": int64(624)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 761",
			subject_id: 761,
			expected:   map[string]interface{}{"subject_id": int64(761)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 1121",
			subject_id: 1121,
			expected:   map[string]interface{}{"subject_id": int64(1121)},
			wantErr:    false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(int(tc.subject_id)),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabPwvRoute, "GET", nil, params, t)

			// Execute request
			handler.GetSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.SubjectLabPwv](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabSkinHandler_Get(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabSkin](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabSkin](client, testMgr.v)

	tests := []struct {
		name       string
		subject_id int64
		payload    map[string]interface{}
		expected   map[string]interface{}
		wantErr    bool
	}{
		{
			name:       "GET by subject_id 1",
			subject_id: 1,
			expected:   map[string]interface{}{"subject_id": int64(1)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 624",
			subject_id: 624,
			expected:   map[string]interface{}{"subject_id": int64(624)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 761",
			subject_id: 761,
			expected:   map[string]interface{}{"subject_id": int64(761)},
			wantErr:    false,
		},
		{
			name:       "GET by subject_id 1121",
			subject_id: 1121,
			expected:   map[string]interface{}{"subject_id": int64(1121)},
			wantErr:    false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"id": strconv.Itoa(int(tc.subject_id)),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabSkinRoute, "GET", nil, params, t)

			// Execute request
			handler.GetSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			ValidateHandlerResponseV3[domain.SubjectLabSkin](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabMriHandler_Patch(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabMri](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabMri](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 select_one update check] id:1 (combo_scanner_type => 1.5): success",
			id:       1,
			payload:  map[string]interface{}{"combo_scanner_type": domain.NewNullString("1.5")},
			expected: map[string]interface{}{"combo_scanner_type": domain.NewNullString("1.5")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (combo_scanner_type => 1.5): success",
			id:       1,
			payload:  map[string]interface{}{"combo_scanner_type": domain.NewNullString("1.5")},
			expected: map[string]interface{}{"combo_scanner_type": domain.NewNullString("1.5")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (combo_scanner_typeh => 3T): success",
			id:       1,
			payload:  map[string]interface{}{"combo_scanner_type": domain.NewNullString("3T")},
			expected: map[string]interface{}{"combo_scanner_type": domain.NewNullString("3T")},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (notes => notes on mri): success",
			id:       1,
			payload:  map[string]interface{}{"notes": domain.NewNullString("notes on mri")},
			expected: map[string]interface{}{"notes": domain.NewNullString("notes on mri")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (notes => notes on mri): success",
			id:       1,
			payload:  map[string]interface{}{"notes": domain.NewNullString("notes on mri")},
			expected: map[string]interface{}{"notes": domain.NewNullString("notes on mri")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (notes => ''): success",
			id:       1,
			payload:  map[string]interface{}{"notes": domain.NewNullString("")},
			expected: map[string]interface{}{"notes": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 date update check] id:1 (scanned_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"scanned_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"scanned_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (scanned_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"scanned_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"scanned_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (scanned_date => Null): success",
			id:       1,
			payload:  map[string]interface{}{"scanned_date": domain.NullDate{}},
			expected: map[string]interface{}{"scanned_date": domain.NullDate{}},
			wantErr:  false,
		},
		{
			name:     "[4 check invalid id] id:0 (combo_scanner_type => ''): err no rows",
			id:       0,
			payload:  map[string]interface{}{"combo_scanner_type": domain.NewNullString("")},
			expected: map[string]interface{}{"combo_scanner_type": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabMriRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectLab(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectLabMri](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabLpHandler_Patch(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabLp](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabLp](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 select_one update check] id:1 (csf_sid => 123): success",
			id:       1,
			payload:  map[string]interface{}{"csf_sid": domain.NewNullString("1.5")},
			expected: map[string]interface{}{"csf_sid": domain.NewNullString("1.5")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (csf_sid => 123): success",
			id:       1,
			payload:  map[string]interface{}{"csf_sid": domain.NewNullString("1.5")},
			expected: map[string]interface{}{"csf_sid": domain.NewNullString("1.5")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (csf_sid => 123): success",
			id:       1,
			payload:  map[string]interface{}{"csf_sid": domain.NewNullString("3T")},
			expected: map[string]interface{}{"csf_sid": domain.NewNullString("3T")},
			wantErr:  false,
		},
		{
			name:     "[2 date update check] id:1 (extracted_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"extracted_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"extracted_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (extracted_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"extracted_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"extracted_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (extracted_date => Null): success",
			id:       1,
			payload:  map[string]interface{}{"extracted_date": domain.NullDate{}},
			expected: map[string]interface{}{"extracted_date": domain.NullDate{}},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (csf_sid => ''): err no rows",
			id:       0,
			payload:  map[string]interface{}{"csf_sid": domain.NewNullString("")},
			expected: map[string]interface{}{"csf_sid": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabLpRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectLab(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectLabLp](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabPwvHandler_Patch(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabPwv](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabPwv](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 text update check] id:16 (notes => notes on pwv): success",
			id:       16,
			payload:  map[string]interface{}{"notes": domain.NewNullString("notes on pwv")},
			expected: map[string]interface{}{"notes": domain.NewNullString("notes on pwv")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:16 (notes => notes on pwv): success",
			id:       16,
			payload:  map[string]interface{}{"notes": domain.NewNullString("notes on pwv")},
			expected: map[string]interface{}{"notes": domain.NewNullString("notes on pwv")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:16 (notes => ''): success",
			id:       16,
			payload:  map[string]interface{}{"notes": domain.NewNullString("")},
			expected: map[string]interface{}{"notes": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[2 date update check] id:16 (test_date => TestDate): success",
			id:       16,
			payload:  map[string]interface{}{"test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:16 (test_date => TestDate): success",
			id:       16,
			payload:  map[string]interface{}{"test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:16 (test_date => Null): success",
			id:       16,
			payload:  map[string]interface{}{"test_date": domain.NullDate{}},
			expected: map[string]interface{}{"test_date": domain.NullDate{}},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (combo_scanner_type => ''): err no rows",
			id:       0,
			payload:  map[string]interface{}{"combo_scanner_type": domain.NewNullString("")},
			expected: map[string]interface{}{"combo_scanner_type": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabPwvRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectLab(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectLabPwv](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabSkinHandler_Patch(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabSkin](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabSkin](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 text update check] id:16 (notes => notes on pwv): success",
			id:       16,
			payload:  map[string]interface{}{"notes": domain.NewNullString("notes on skin")},
			expected: map[string]interface{}{"notes": domain.NewNullString("notes on skin")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:16 (notes => notes on pwv): success",
			id:       16,
			payload:  map[string]interface{}{"notes": domain.NewNullString("notes on skin")},
			expected: map[string]interface{}{"notes": domain.NewNullString("notes on skin")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:16 (notes => ''): success",
			id:       16,
			payload:  map[string]interface{}{"notes": domain.NewNullString("")},
			expected: map[string]interface{}{"notes": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[2 date update check] id:16 (test_date => TestDate): success",
			id:       16,
			payload:  map[string]interface{}{"test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:16 (test_date => TestDate): success",
			id:       16,
			payload:  map[string]interface{}{"test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:16 (test_date => Null): success",
			id:       16,
			payload:  map[string]interface{}{"test_date": domain.NullDate{}},
			expected: map[string]interface{}{"test_date": domain.NullDate{}},
			wantErr:  false,
		},
		{
			name:     "[3 check invalid id] id:0 (combo_scanner_type => ''): err no rows",
			id:       0,
			payload:  map[string]interface{}{"combo_scanner_type": domain.NewNullString("")},
			expected: map[string]interface{}{"combo_scanner_type": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabSkinRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectLab(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectLabSkin](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabPetHandler_Patch(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabPet](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabPet](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 text update check] id:1 (combo_pet_image_type => Tau): success",
			id:       1,
			payload:  map[string]interface{}{"combo_pet_image_type": domain.NewNullString("Tau")},
			expected: map[string]interface{}{"combo_pet_image_type": domain.NewNullString("Tau")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (notes => Tau): success",
			id:       1,
			payload:  map[string]interface{}{"combo_pet_image_type": domain.NewNullString("Tau")},
			expected: map[string]interface{}{"combo_pet_image_type": domain.NewNullString("Tau")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (combo_pet_image_type => ''): success",
			id:       1,
			payload:  map[string]interface{}{"combo_pet_image_type": domain.NewNullString("")},
			expected: map[string]interface{}{"combo_pet_image_type": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[1 text update check] id:1 (notes => notes on pet): success",
			id:       1,
			payload:  map[string]interface{}{"notes": domain.NewNullString("notes on pet")},
			expected: map[string]interface{}{"notes": domain.NewNullString("notes on pet")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (notes => notes on pet): success",
			id:       1,
			payload:  map[string]interface{}{"notes": domain.NewNullString("notes on pet")},
			expected: map[string]interface{}{"notes": domain.NewNullString("notes on pet")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (notes => ''): success",
			id:       1,
			payload:  map[string]interface{}{"notes": domain.NewNullString("")},
			expected: map[string]interface{}{"notes": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 date update check] id:1 (scanned_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"scanned_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"scanned_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (scanned_date => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"scanned_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"scanned_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (scanned_date => Null): success",
			id:       1,
			payload:  map[string]interface{}{"scanned_date": domain.NullDate{}},
			expected: map[string]interface{}{"scanned_date": domain.NullDate{}},
			wantErr:  false,
		},
		{
			name:     "[4 check invalid id] id:0 (combo_pet_image_type => ''): err no rows",
			id:       0,
			payload:  map[string]interface{}{"combo_pet_image_type": domain.NewNullString("")},
			expected: map[string]interface{}{"combo_pet_image_type": nil},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabPetRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectLab(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectLabPet](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectLabMriHandler_Post(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabMri](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabMri](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[select-one upload check] id:3 (combo_scanner_type => 3T): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "combo_scanner_type": domain.NewNullString("3T")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:3 (notes => notes on mri): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "notes": domain.NewNullString("notes on mri")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"subject_id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabMriRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_lab_mri"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectLabMri](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}

func TestSubjectLabLpHandler_Post(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabLp](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabLp](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[select-one upload check] id:3 (csf_sid => 123): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "csf_sid": domain.NewNullString("123")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[date upload check] id:3 (extracted_date => testDate): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "extracted_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"subject_id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabLpRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_lab_lp"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectLabLp](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}

func TestSubjectLabPwvHandler_Post(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabPwv](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabPwv](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[date upload check] id:3 (test_date => testDate): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:3 (notes => notes on pwv): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "notes": domain.NewNullString("notes on pwv")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"subject_id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabPwvRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_lab_pwv"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectLabPwv](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}

func TestSubjectLabSkinHandler_Post(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabSkin](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabSkin](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[date upload check] id:3 (test_date => testDate): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "test_date": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:3 (notes => notes on pwv): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "notes": domain.NewNullString("notes on skin")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"subject_id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabSkinRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_lab_skin"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectLabSkin](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}

func TestSubjectLabPetHandler_Post(t *testing.T) {
	client := db.NewSubjectLabClient[domain.SubjectLabPet](testMgr.dbClient)
	handler := api.NewSubjectLabHandler[domain.SubjectLabPet](client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[select-one upload check] id:3 (combo_pet_image_type => Tau): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "combo_pet_image_type": domain.NewNullString("Tau")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[text upload check] id:3 (notes => notes on pet): success",
			id:       3,
			payload:  map[string]interface{}{"subject_id": 3, "notes": domain.NewNullString("notes on pet")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// Prepare request
			params := map[string]string{
				"subject_id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectLabPetRoute, "POST", tc.payload, params, t)

			// get expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject_lab_amyloid"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// Execute the request
			handler.PostSubjectLab(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectLabPet](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := client.DeleteByID(expectedId); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
