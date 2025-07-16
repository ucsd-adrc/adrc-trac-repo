package db_test

import (
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/services"
)

func TestRedcapRecordsClient_IngestRecords(t *testing.T) {
	t.Parallel()
	rs := services.NewRedcapService()
	redcapRecordsClient := db.NewRedcapRecordsClient(testMgr.dbClient, rs)

	tests := []struct {
		name           string
		username       string
		expectedFields map[string]interface{}
		wantErr        bool
	}{
		{
			name:           "GET",
			username:       "Jo",
			expectedFields: map[string]interface{}{},
			wantErr:        false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := redcapRecordsClient.IngestRecords()
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}
			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			t.Logf("query successful, received: %s", jsonResult)

			/*if !tc.wantErr {
				ValidateQueryResponse[domain.RedcapRecords](got, tc.expectedFields, t)
			}*/
		})
	}
}

func TestRedcapRecordsClient_InsertRegistryRecords(t *testing.T) {
	rs := services.NewRedcapService()
	redcapRecordsClient := db.NewRedcapRecordsClient(testMgr.dbClient, rs)

	tests := []struct {
		name         string
		redcapRecord []domain.RedcapRecords
		expected     map[string]interface{}
		wantErr      bool
	}{
		{
			name:         "Subject 1 - participant name entry",
			redcapRecord: []domain.RedcapRecords{{RecordID: 30, FirstName: domain.NewNullString("zinc"), LastName: domain.NewNullString("eo"), Dob: domain.NewNullString("1999-01-23")}},
			expected:     map[string]interface{}{"record_id": int64(30), "first_name": domain.NewNullString("zinc"), "last_name": domain.NewNullString("eo")},
			wantErr:      false,
		},
		{
			name:         "Subject 1 - contacts informant info entry",
			redcapRecord: []domain.RedcapRecords{{RecordID: 30, FirstName: domain.NewNullString("zinc"), LastName: domain.NewNullString("eo"), PartnerEmail: domain.NewNullString("partner@gmail.com"), PrefPersContact2: domain.NewNullString("Checked"), Dob: domain.NewNullString("1999-01-23")}},
			expected:     map[string]interface{}{"record_id": int64(30), "first_name": domain.NewNullString("zinc"), "last_name": domain.NewNullString("eo"), "partner_email": domain.NewNullString("partner@gmail.com"), "prefer_contact_partner": domain.NewNullString("Yes")},
			wantErr:      false,
		},
		{
			name:         "Subject 1 - contacts subject info entry",
			redcapRecord: []domain.RedcapRecords{{RecordID: 30, FirstName: domain.NewNullString("zinc"), LastName: domain.NewNullString("eo"), Email: domain.NewNullString("bigbig@gmail.com"), PrefPersContact1: domain.NewNullString("Checked"), Dob: domain.NewNullString("1999-01-23")}},
			expected:     map[string]interface{}{"record_id": int64(30), "first_name": domain.NewNullString("zinc"), "last_name": domain.NewNullString("eo"), "email_primary": domain.NewNullString("bigbig@gmail.com"), "prefer_contact_participant": domain.NewNullString("Yes")},
			wantErr:      false,
		},
		{
			name:         "Subject 1 - tbl_subject entry",
			redcapRecord: []domain.RedcapRecords{{RecordID: 30, FirstName: domain.NewNullString("zinc"), LastName: domain.NewNullString("eo"), Hispanic: domain.NewNullString("Yes"), Dob: domain.NewNullString("1999-01-23")}},
			expected:     map[string]interface{}{"record_id": int64(30), "first_name": domain.NewNullString("zinc"), "last_name": domain.NewNullString("eo"), "hispanic": domain.NewNullString("Yes")},
			wantErr:      false,
		},
		{
			name:         "Subject 1 - tbl_subject_screen entry",
			redcapRecord: []domain.RedcapRecords{{RecordID: 30, FirstName: domain.NewNullString("zinc"), LastName: domain.NewNullString("eo"), HeadTraum: domain.NewNullString("Yes"), Dob: domain.NewNullString("1999-01-23")}},
			expected:     map[string]interface{}{"record_id": int64(30), "first_name": domain.NewNullString("zinc"), "last_name": domain.NewNullString("eo"), "ms_headtraum_wloss": domain.NewNullString("Yes")},
			wantErr:      false,
		},
		{
			name:         "Subject 1 - referral source (tbl_recruitment) entry",
			redcapRecord: []domain.RedcapRecords{{RecordID: 30, FirstName: domain.NewNullString("zinc"), LastName: domain.NewNullString("eo"), ReferralSource: domain.NewNullString("Other (specify)"), ReferralSourceOther: domain.NewNullString("Big time"), Dob: domain.NewNullString("1999-01-23")}},
			expected:     map[string]interface{}{"record_id": int64(30), "first_name": domain.NewNullString("zinc"), "last_name": domain.NewNullString("eo"), "referral_source_combo": domain.NewNullString("Other"), "referral_comments": domain.NewNullString("Big time; ")},
			wantErr:      false,
		},
		{
			name:         "Subject 1 - pacemaker & bloodthinner (tbl_subject) entry",
			redcapRecord: []domain.RedcapRecords{{RecordID: 30, FirstName: domain.NewNullString("zinc"), LastName: domain.NewNullString("eo"), MetalPacemaker: domain.NewNullString("Yes"), BloodThinner: domain.NewNullString("Yes"), Dob: domain.NewNullString("1999-01-23")}},
			expected:     map[string]interface{}{"record_id": int64(30), "first_name": domain.NewNullString("zinc"), "last_name": domain.NewNullString("eo"), "metal_pacemaker": domain.NewNullString("Yes"), "metal_pacemaker_note": domain.NewNullString("UPD | PACEMAKER: Yes, PACEMAKER_NOTE: NULL, METAL_HEAD: NULL, METAL_HEAD_NOTE: NULL, METAL_EYES: NULL, IMPED_METAL_DEV: NULL, IMPED_METAL_DEV_NOTE: NULL, DENTAL_IMPL_METAL: NULL, SURGY_BONE: NULL, WEIGH_GT_300: NULL, PREGNANT: NULL, PCLAUSTROPHOBIA: NULL, MED_PROB_FLAT_ON_BCK: NULL, MED_PROB_FLAT_ON_BCK_NOTE: NULL, IUD: NULL, VESSELS_DEVICES: NULL, VESSELS_DEVICES_NOTE: NULL, METAL_ON_BODY: NULL, METAL_ON_BODY_NOTE: NULL, PIERCING: NULL, PIERCING_NOTE: NULL, CSF_SHUNT: NULL, TATTOO: NULL, TATTOO_NOTE: NULL, PREV_SURGERY: NULL, PREV_SURGERY_DATE: NULL, PREV_SURGERY_DETAILS: NULL, COND_PREV_MRI: NULL, COND_PREV_MRI_NOTE: NULL, ASTHMA_ALLERGY: NULL, MED_ALLERGY: NULL, TRANS_MED_PATCH: NULL, TRANS_MED_PATCH_NOTE: NULL, HEARING_AID_OR_DENT: NULL, MRI_NOTES: NULL | ENDUPD "), "blood_thinner": domain.NewNullString("Yes"), "blood_thinner_note": domain.NewNullString("UPD | RCNT_HEAD_INJURY: NULL, MEDS_INFR_BLOOD_CLOT: Yes, RHIST_DIS_INFR_CLOT: NULL, NEURO_PROBLEMS: NULL, RALLERGY_LATEX: NULL, LP_NOTES: NULL | ENDUPD ")},
			wantErr:      false,
		},
		{
			name:         "Subject 1 - participantOos (tbl_subject_referred, protocol_id=55) entry",
			redcapRecord: []domain.RedcapRecords{{RecordID: 30, FirstName: domain.NewNullString("zinc"), LastName: domain.NewNullString("eo"), ParticipateOos: domain.NewNullString("Yes"), Dob: domain.NewNullString("1999-01-23")}},
			expected:     map[string]interface{}{"record_id": int64(30), "first_name": domain.NewNullString("zinc"), "last_name": domain.NewNullString("eo"), "participate_oos": domain.NewNullString("PENDING")},
			wantErr:      false,
		},
		{
			name:         "Subject 1 - status (tbl_subject_referred, protocol_id=346) entry",
			redcapRecord: []domain.RedcapRecords{{RecordID: 30, FirstName: domain.NewNullString("zinc"), LastName: domain.NewNullString("eo"), Status: domain.NewNullString("Yes"), Dob: domain.NewNullString("1999-01-23")}},
			expected:     map[string]interface{}{"record_id": int64(30), "first_name": domain.NewNullString("zinc"), "last_name": domain.NewNullString("eo"), "status": domain.NewNullString("ENROLLED/CONSENTED")},
			wantErr:      false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			/*var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}*/
			records, _, err := redcapRecordsClient.InsertRegistryRecords(tc.redcapRecord)
			got := domain.RedcapRecordsFromDb{}

			for _, record := range records {
				if record.FirstName == tc.expected["first_name"] && record.LastName == tc.expected["last_name"] {
					got = record
				}
			}

			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			if tc.wantErr {
				return
			}

			/*if got.SubjectID != expectedId-1 {
				t.Errorf("expected id: %v, got: %v", expectedId, got.SubjectID)
			}*/

			if !tc.wantErr {
				ValidateQueryResponse[domain.RedcapRecordsFromDb](got, tc.expected, t)
			}
		})
	}
}
