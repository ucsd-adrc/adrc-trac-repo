package api_test

import (
	"encoding/json"
	"net/http/httptest"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func generateExpectedComboTblBody(client domain.ComboTblAccessor, tblname string, t *testing.T) string {
	if tblname == "combo_staff_location" {
		comboTbl, err := client.ReadStaffLocation(tblname)
		if err != nil {
			t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
		}

		response, err := json.Marshal(domain.GetComboTblStaffLocationRenderer(comboTbl))
		if err != nil {
			t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
		}

		return string(response)

	}

	if tblname == "combo_usps_state_abbrev" {
		comboTbl, err := client.ReadUSPSStateAbbrev(tblname)
		if err != nil {
			t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
		}

		response, err := json.Marshal(domain.GetComboTblUSPSStateAbbrevRenderer(comboTbl))
		if err != nil {
			t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
		}

		return string(response)
	}

	comboTbl, err := client.ReadAll(tblname)
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetComboTblRenderer(comboTbl))
	if err != nil {
		t.Fatalf("generateExpectedBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func TestComboTblHandler_GetComboTbl(t *testing.T) {
	client := db.NewComboTblClient(testMgr.dbClient)
	handler := api.NewComboTblHandler(client, testMgr.v)

	tests := []handlerTestCase{
		{
			name:           "OK_combo_facilitating_program",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/combo/combo_facilitating_program", nil), map[string]string{"tbl_name": "combo_facilitating_program"}),
			expectedBody:   generateExpectedComboTblBody(client, "combo_facilitating_program", t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_combo_referral_src",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/combo/combo_referral_src", nil), map[string]string{"tbl_name": "combo_referral_src"}),
			expectedBody:   generateExpectedComboTblBody(client, "combo_referral_src", t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_combo_scanner_location",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/combo/combo_scanner_location", nil), map[string]string{"tbl_name": "combo_scanner_location"}),
			expectedBody:   generateExpectedComboTblBody(client, "combo_scanner_location", t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_combo_demographic_gender",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/combo/combo_demographic_gender", nil), map[string]string{"tbl_name": "combo_demographic_gender"}),
			expectedBody:   generateExpectedComboTblBody(client, "combo_demographic_gender", t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_combo_staff_location",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/combo/combo_staff_location", nil), map[string]string{"tbl_name": "combo_staff_location"}),
			expectedBody:   generateExpectedComboTblBody(client, "combo_staff_location", t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_combo_usps_state_abbrev",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/combo/combo_usps_state_abbrev", nil), map[string]string{"tbl_name": "combo_usps_state_abbrev"}),
			expectedBody:   generateExpectedComboTblBody(client, "combo_usps_state_abbrev", t),
			expectedHeader: jsonHeader,
		},
		{
			name:           "OK_combo_scanner_availability",
			rec:            httptest.NewRecorder(),
			req:            AddChiUrlParams(httptest.NewRequest("GET", "/combo/combo_scanner_availability", nil), map[string]string{"tbl_name": "combo_scanner_availability"}),
			expectedBody:   generateExpectedComboTblBody(client, "combo_scanner_availability", t),
			expectedHeader: jsonHeader,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			handler.GetComboTbl(tc.rec, tc.req)
			ValidateHandlerResponse(tc, t)
		})
	}
}
