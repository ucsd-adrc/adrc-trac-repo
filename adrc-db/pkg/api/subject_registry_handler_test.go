package api_test

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedSubjectRegistryBody(client domain.SubjectRegistryAccessor, id int64, t *testing.T) string {
	registry, err := client.ReadBySubjectID(id)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetSubjectRegistryRenderer(registry))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func generateExpectedMriFormBody(client domain.SubjectRegistryAccessor, id int64, t *testing.T) string {
	form, err := client.ReadMriFormByID(id)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetMriFormRenderer([]domain.MriScreeningForm{form}))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func generateExpectedLpFormBody(client domain.SubjectRegistryAccessor, id int64, t *testing.T) string {
	form, err := client.ReadLpFormByID(id)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetLpFormRenderer([]domain.LpScreeningForm{form}))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func generateExpectedPetFormBody(client domain.SubjectRegistryAccessor, id int64, t *testing.T) string {
	form, err := client.ReadPetFormByID(id)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetPetFormRenderer([]domain.PetScreeningForm{form}))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestSubjectRegistryHandler_GetSubjectRegistry(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/1", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedSubjectRegistryBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/2", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedSubjectRegistryBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/3", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedSubjectRegistryBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_EMPTY_0",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/0", nil), map[string]string{"id": "0"}),
			expectedBody:   generateExpectedSubjectRegistryBody(client, 0, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectRegistry(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectRegistryHandler_GetMriForm(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/1/?queryBy=mri", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedMriFormBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/2/?queryBy=mri", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedMriFormBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/3/?queryBy=mri", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedMriFormBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectRegistry(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectRegistryHandler_GetLpForm(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/1/?queryBy=lp", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedLpFormBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/2/?queryBy=lp", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedLpFormBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/3/?queryBy=lp", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedLpFormBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectRegistry(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectRegistryHandler_GetPetForm(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_1",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/1/?queryBy=pet", nil), map[string]string{"id": "1"}),
			expectedBody:   generateExpectedPetFormBody(client, 1, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_2",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/2/?queryBy=pet", nil), map[string]string{"id": "2"}),
			expectedBody:   generateExpectedPetFormBody(client, 2, t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_3",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/subject_registry/3/?queryBy=pet", nil), map[string]string{"id": "3"}),
			expectedBody:   generateExpectedPetFormBody(client, 3, t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetSubjectRegistry(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}

func TestSubjectRegistryHandler_PatchSubjectRegistry(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 bool update check] id:1 (consents_homebound => true): success",
			id:       1,
			payload:  map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			expected: map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (consents_homebound => true): success",
			id:       1,
			payload:  map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			expected: map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (consents_homebound => false): success",
			id:       1,
			payload:  map[string]interface{}{"consents_homebound": domain.NewNullBool(false)},
			expected: map[string]interface{}{"consents_homebound": domain.NewNullBool(false)},
			wantErr:  false,
		},
		{
			name:     "[2 text update check] id:1 (ucsd_mrn => some id): success",
			id:       1,
			payload:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			expected: map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (ucsd_mrn => some id): success",
			id:       1,
			payload:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			expected: map[string]interface{}{"ucsd_mrn": domain.NewNullString("some id")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (ucsd_mrn => ''): success",
			id:       1,
			payload:  map[string]interface{}{"ucsd_mrn": domain.NewNullString("")},
			expected: map[string]interface{}{"ucsd_mrn": domain.NewNullString("")},
			wantErr:  false,
		},
		{
			name:     "[3 date update check] id:1 (dod => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (dod => TestDate): success",
			id:       1,
			payload:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			expected: map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Time: testDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (dod => Null): success",
			id:       1,
			payload:  map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			expected: map[string]interface{}{"dod": domain.NullDate{NullTime: sql.NullTime{Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[4 enrollment_date trigger set] id:7026 (subject_referred_status_combo => 'ENROLLED\\CONSENTED')",
			id:       7026,
			payload:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED")},
			expected: map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[4 enrollment_date persistence] id:7026 (subject_referred_status_combo => 'NA')",
			id:       7026,
			payload:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("NA")},
			expected: map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("NA"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[4 enrollment_date persistence 2] id:7026 (subject_referred_status_combo => 'ENROLLED\\CONSENTED')",
			id:       7026,
			payload:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED")},
			expected: map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED"), "enrollment_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[5 exclude_all_date trigger set] id:4 (exclude_all_protocols => True)",
			id:       4,
			payload:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true)},
			expected: map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true), "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[5 exclude_all_date persistence] id:4 (exclude_all_protocols => False)",
			id:       4,
			payload:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(false)},
			expected: map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(false), "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[5 exclude_all_date persistence 2] id:4 (exclude_all_protocols => True)",
			id:       4,
			payload:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true)},
			expected: map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true), "exclude_all_date": domain.NullDate{NullTime: sql.NullTime{Time: currDate, Valid: true}}},
			wantErr:  false,
		},
		{
			name:     "[6 check invalid id] id:0 (consents_homebound => true): err no rows",
			id:       0,
			payload:  map[string]interface{}{"consents_homebound": domain.NewNullBool(true)},
			expected: map[string]interface{}{"consents_homebound": domain.NullBool{}},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectRegistryRoute, "PATCH", tc.payload, params, t)
			handler.PatchSubjectRegistry(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.SubjectRegistry](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectRegistryHandler_PatchMriForm(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		form     string
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 string update check] id:1 (mri_contraindicat_pacemaker => Yes): success",
			id:       1,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (mri_contraindicat_pacemaker => Yes): success",
			id:       1,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (mri_contraindicat_pacemaker => No): success",
			id:       1,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("No")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("No")},
			wantErr:  false,
		},
		{
			name:     "[2 con trigger check] id:1 (mri_contraindicat_pacemaker => Yes): success",
			id:       1,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes"), "demographic_procedure_agree_consent_imaging_con": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (mri_contraindicat_pacemaker => Yes): success",
			id:       1,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes"), "demographic_procedure_agree_consent_imaging_con": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (mri_contraindicat_pacemaker => No): success",
			id:       1,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("No")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("No"), "demographic_procedure_agree_consent_imaging_con": domain.NewNullString("Maybe")},
			wantErr:  false,
		},
		{
			name:     "[3 note trigger check] id:1 (mri_contraindicat_pacemaker => Bingo): success",
			id:       2,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Bingo")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Bingo"), "demographic_procedure_agree_consent_imaging_note": domain.NewNullString("UPD | PACEMAKER: Bingo, PACEMAKER_NOTE: NULL, METAL_HEAD: NULL, METAL_HEAD_NOTE: NULL, METAL_EYES: NULL, IMPED_METAL_DEV: NULL, IMPED_METAL_DEV_NOTE: NULL, DENTAL_IMPL_METAL: NULL, SURGY_BONE: NULL, WEIGH_GT_300: NULL, PREGNANT: NULL, PCLAUSTROPHOBIA: NULL, MED_PROB_FLAT_ON_BCK: NULL, MED_PROB_FLAT_ON_BCK_NOTE: NULL, IUD: NULL, VESSELS_DEVICES: NULL, VESSELS_DEVICES_NOTE: NULL, METAL_ON_BODY: NULL, METAL_ON_BODY_NOTE: NULL, PIERCING: NULL, PIERCING_NOTE: NULL, CSF_SHUNT: NULL, TATTOO: NULL, TATTOO_NOTE: NULL, PREV_SURGERY: NULL, PREV_SURGERY_DATE: NULL, PREV_SURGERY_DETAILS: NULL, COND_PREV_MRI: NULL, COND_PREV_MRI_NOTE: NULL, ASTHMA_ALLERGY: NULL, MED_ALLERGY: NULL, TRANS_MED_PATCH: NULL, TRANS_MED_PATCH_NOTE: NULL, HEARING_AID_OR_DENT: NULL, MRI_NOTES: NULL | ENDUPD ")},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (mri_contraindicat_pacemaker => Bingo): success",
			id:       2,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Bingo")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Bingo"), "demographic_procedure_agree_consent_imaging_note": domain.NewNullString("UPD | PACEMAKER: Bingo, PACEMAKER_NOTE: NULL, METAL_HEAD: NULL, METAL_HEAD_NOTE: NULL, METAL_EYES: NULL, IMPED_METAL_DEV: NULL, IMPED_METAL_DEV_NOTE: NULL, DENTAL_IMPL_METAL: NULL, SURGY_BONE: NULL, WEIGH_GT_300: NULL, PREGNANT: NULL, PCLAUSTROPHOBIA: NULL, MED_PROB_FLAT_ON_BCK: NULL, MED_PROB_FLAT_ON_BCK_NOTE: NULL, IUD: NULL, VESSELS_DEVICES: NULL, VESSELS_DEVICES_NOTE: NULL, METAL_ON_BODY: NULL, METAL_ON_BODY_NOTE: NULL, PIERCING: NULL, PIERCING_NOTE: NULL, CSF_SHUNT: NULL, TATTOO: NULL, TATTOO_NOTE: NULL, PREV_SURGERY: NULL, PREV_SURGERY_DATE: NULL, PREV_SURGERY_DETAILS: NULL, COND_PREV_MRI: NULL, COND_PREV_MRI_NOTE: NULL, ASTHMA_ALLERGY: NULL, MED_ALLERGY: NULL, TRANS_MED_PATCH: NULL, TRANS_MED_PATCH_NOTE: NULL, HEARING_AID_OR_DENT: NULL, MRI_NOTES: NULL | ENDUPD ")},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (mri_contraindicat_pacemaker => No): success",
			id:       2,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("No")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("No"), "demographic_procedure_agree_consent_imaging_note": domain.NewNullString("UPD | PACEMAKER: No, PACEMAKER_NOTE: NULL, METAL_HEAD: NULL, METAL_HEAD_NOTE: NULL, METAL_EYES: NULL, IMPED_METAL_DEV: NULL, IMPED_METAL_DEV_NOTE: NULL, DENTAL_IMPL_METAL: NULL, SURGY_BONE: NULL, WEIGH_GT_300: NULL, PREGNANT: NULL, PCLAUSTROPHOBIA: NULL, MED_PROB_FLAT_ON_BCK: NULL, MED_PROB_FLAT_ON_BCK_NOTE: NULL, IUD: NULL, VESSELS_DEVICES: NULL, VESSELS_DEVICES_NOTE: NULL, METAL_ON_BODY: NULL, METAL_ON_BODY_NOTE: NULL, PIERCING: NULL, PIERCING_NOTE: NULL, CSF_SHUNT: NULL, TATTOO: NULL, TATTOO_NOTE: NULL, PREV_SURGERY: NULL, PREV_SURGERY_DATE: NULL, PREV_SURGERY_DETAILS: NULL, COND_PREV_MRI: NULL, COND_PREV_MRI_NOTE: NULL, ASTHMA_ALLERGY: NULL, MED_ALLERGY: NULL, TRANS_MED_PATCH: NULL, TRANS_MED_PATCH_NOTE: NULL, HEARING_AID_OR_DENT: NULL, MRI_NOTES: NULL | ENDUPD ")},
			wantErr:  false,
		},
		{
			name:     "[6 check invalid id] id:0 (mri_contraindicat_pacemaker => Yes): err no rows",
			id:       0,
			form:     "mri",
			payload:  map[string]interface{}{"mri_contraindicat_pacemaker": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"mri_contraindicat_pacemaker": domain.NullString{}},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(fmt.Sprintf("%s/?queryBy=%s", api.SubjectRegistryRoute, tc.form), "PATCH", tc.payload, params, t)
			handler.PatchSubjectRegistry(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.MriScreeningForm](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectRegistryHandler_PatchLpForm(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		form     string
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 string update check] id:1 (lp_med_conflcit_clot => Yes): success",
			id:       1,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (lp_med_conflcit_clot => Yes): success",
			id:       1,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (lp_med_conflcit_clot => No): success",
			id:       1,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("No")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("No")},
			wantErr:  false,
		},
		{
			name:     "[2 con trigger check] id:1 (lp_med_conflcit_clot => Yes): success",
			id:       1,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Yes"), "demographic_procedure_agree_lumbar_puncture_con": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (lp_med_conflcit_clot => Yes): success",
			id:       1,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Yes"), "demographic_procedure_agree_lumbar_puncture_con": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (lp_med_conflcit_clot => No): success",
			id:       1,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("No")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("No"), "demographic_procedure_agree_lumbar_puncture_con": domain.NewNullString("Maybe")},
			wantErr:  false,
		},
		{
			name:     "[3 note trigger check] id:1 (lp_med_conflcit_clot => Bingo): success",
			id:       2,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Bingo")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Bingo"), "demographic_procedure_agree_consent_lumbar_puncture_note": domain.NewNullString("UPD | RCNT_HEAD_INJURY: NULL, MEDS_INFR_BLOOD_CLOT: Bingo, RHIST_DIS_INFR_CLOT: NULL, NEURO_PROBLEMS: NULL, RALLERGY_LATEX: NULL, LP_NOTES: NULL | ENDUPD ")},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (lp_med_conflcit_clot => Bingo): success",
			id:       2,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Bingo")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Bingo"), "demographic_procedure_agree_consent_lumbar_puncture_note": domain.NewNullString("UPD | RCNT_HEAD_INJURY: NULL, MEDS_INFR_BLOOD_CLOT: Bingo, RHIST_DIS_INFR_CLOT: NULL, NEURO_PROBLEMS: NULL, RALLERGY_LATEX: NULL, LP_NOTES: NULL | ENDUPD ")},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (lp_med_conflcit_clot => No): success",
			id:       2,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("No")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("No"), "demographic_procedure_agree_consent_lumbar_puncture_note": domain.NewNullString("UPD | RCNT_HEAD_INJURY: NULL, MEDS_INFR_BLOOD_CLOT: No, RHIST_DIS_INFR_CLOT: NULL, NEURO_PROBLEMS: NULL, RALLERGY_LATEX: NULL, LP_NOTES: NULL | ENDUPD ")},
			wantErr:  false,
		},
		{
			name:     "[6 check invalid id] id:0 (lp_med_conflcit_clot => Yes): err no rows",
			id:       0,
			form:     "lp",
			payload:  map[string]interface{}{"lp_med_conflcit_clot": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"lp_med_conflcit_clot": domain.NullString{}},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(fmt.Sprintf("%s/?queryBy=%s", api.SubjectRegistryRoute, tc.form), "PATCH", tc.payload, params, t)
			handler.PatchSubjectRegistry(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.LpScreeningForm](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectRegistryHandler_PatchPetForm(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []struct {
		name     string
		id       int64
		form     string
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[1 string update check] id:1 (pet_hist_rad_therapy => Yes): success",
			id:       1,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[1 idempotency check] id:1 (pet_hist_rad_therapy => Yes): success",
			id:       1,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Yes")},
			wantErr:  false,
		},
		{
			name:     "[1 cleanup \\ reset] id:1 (pet_hist_rad_therapy => No): success",
			id:       1,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("No")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("No")},
			wantErr:  false,
		},
		{
			name:     "[2 con trigger check] id:1 (pet_hist_rad_therapy => No): success",
			id:       1,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("No")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("No"), "demographic_procedure_agree_consent_pet_imaging_con": domain.NewNullString("Maybe")},
			wantErr:  false,
		},
		{
			name:     "[2 idempotency check] id:1 (pet_hist_rad_therapy => No): success",
			id:       1,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("No")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("No"), "demographic_procedure_agree_consent_pet_imaging_con": domain.NewNullString("Maybe")},
			wantErr:  false,
		},
		{
			name:     "[2 cleanup \\ reset] id:1 (pet_hist_rad_therapy => Yes): success",
			id:       1,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Yes"), "demographic_procedure_agree_consent_pet_imaging_con": domain.NewNullString("Maybe")},
			wantErr:  false,
		},
		{
			name:     "[3 note trigger check] id:1 (pet_hist_rad_therapy => Bingo): success",
			id:       2,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Bingo")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Bingo"), "demographic_procedure_agree_consent_pet_note": domain.NewNullString("UPD | RADIATION_THERAPY: Bingo, RECENT_PET: NULL, LAST_PET: NULL, PET_NOTES: NULL | ENDUPD ")},
			wantErr:  false,
		},
		{
			name:     "[3 idempotency check] id:1 (pet_hist_rad_therapy => Bingo): success",
			id:       2,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Bingo")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Bingo"), "demographic_procedure_agree_consent_pet_note": domain.NewNullString("UPD | RADIATION_THERAPY: Bingo, RECENT_PET: NULL, LAST_PET: NULL, PET_NOTES: NULL | ENDUPD ")},
			wantErr:  false,
		},
		{
			name:     "[3 cleanup \\ reset] id:1 (pet_hist_rad_therapy => No): success",
			id:       2,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("No")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("No"), "demographic_procedure_agree_consent_pet_note": domain.NewNullString("UPD | RADIATION_THERAPY: No, RECENT_PET: NULL, LAST_PET: NULL, PET_NOTES: NULL | ENDUPD ")},
			wantErr:  false,
		},
		{
			name:     "[6 check invalid id] id:0 (pet_hist_rad_therapy => Yes): err no rows",
			id:       0,
			form:     "pet",
			payload:  map[string]interface{}{"pet_hist_rad_therapy": domain.NewNullString("Yes")},
			expected: map[string]interface{}{"pet_hist_rad_therapy": domain.NullString{}},
			wantErr:  true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.id),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(fmt.Sprintf("%s/?queryBy=%s", api.SubjectRegistryRoute, tc.form), "PATCH", tc.payload, params, t)
			handler.PatchSubjectRegistry(rec, req)

			res := rec.Result()
			defer res.Body.Close()

			ValidateHandlerResponseV3[domain.PetScreeningForm](res, tc.expected, tc.wantErr, t)
		})
	}
}

func TestSubjectRegistryHandler_PostSubjectRegistry(t *testing.T) {
	client := db.NewSubjectRegistryClient(testMgr.dbClient)
	handler := api.NewSubjectRegistryHandler(client, testMgr.v)

	tests := []struct {
		name     string
		payload  map[string]interface{}
		expected map[string]interface{}
		wantErr  bool
	}{
		{
			name:     "[01 exclude_all trigger check] ExcludeAll -> True",
			payload:  map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true)},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:     "[02 subject_referred_status trigger check] SubjectReferredStatus -> ENROLLED\\CONSENTED",
			payload:  map[string]interface{}{"subject_referred_status_combo": domain.NewNullString("ENROLLED/CONSENTED")},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
		{
			name:    "[exclude_all trigger check] id:7026 (ExcludeProtocols => true): success",
			payload: map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true), "subject_id": int64(7026)},
			// expected: map[string]interface{}{"exclude_all_protocols": domain.NewNullBool(true)},
			expected: map[string]interface{}{},
			wantErr:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			var subjID int64
			// if not targetting a specific subject, create an unbound entry in tbl_subject
			if _, exists := tc.payload["id"]; !exists {
				var err error

				subjectClient := db.NewSubjectClient(testMgr.dbClient)
				subjID, err = subjectClient.Create(domain.Subject{
					FirstName: "SubjectRegistryHandlerPost",
					LastName:  "Test",
				})
				if err != nil {
					t.Fatalf("%s", err)
				}
				defer subjectClient.DeleteByID(subjID)
			} else {
				subjID = tc.payload["subject_id"].(int64)

				// remove fields from non-secondary table before checking InsertTable
				delete(tc.payload, "subject_id")
			}

			// get expected id from the table to be inserted into
			var expectedId int64
			tblName, err := findInsertTable[domain.SubjectRegistry](tc.payload)
			if err != nil {
				t.Fatalf("%s", err)
			}
			if err := getNextID(&expectedId, tblName); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			tc.expected["id"] = expectedId

			// set SubjectID to properly test Creation in tbl_recruitment / tbl_subject_referred
			tc.payload["subject_id"] = subjID

			// Prepare request
			params := map[string]string{
				"id": fmt.Sprintf("%d", tc.payload["id"]),
			}
			rec := httptest.NewRecorder()
			req := GenerateRequest(api.SubjectRegistryRoute, "POST", tc.payload, params, t)

			// Execute the request
			handler.PostSubjectRegistry(rec, req)
			res := rec.Result()
			defer res.Body.Close()

			// Validate response w/ expected
			// -- POST only expects ID to be returned
			ValidateHandlerResponseV3[domain.SubjectRegistry](res, tc.expected, tc.wantErr, t)

			// cleanup afterwards
			if err := testMgr.dbClient.DeleteByID(expectedId, tblName); err != nil {
				t.Errorf("unexpected error while cleaning up w/ DeleteByID: %s", err)
			}
		})
	}
}
