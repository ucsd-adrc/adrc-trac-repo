package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestStaffClient_ReadByID(t *testing.T) {
	staffClient := db.NewStaffClient(testMgr.dbClient)
	maxID, err := staffClient.GetMaxID()
	if err != nil {
		t.Fatalf("GetMaxID failure: %s", err)
	}

	tests := []struct {
		name string
		id   int64
	}{
		{
			name: "GET id 1",
			id:   1,
		},
		{
			name: "GET id 2",
			id:   2,
		},
		{
			name: "GET id 0",
			id:   0,
		},
		{
			name: "GET (MAX(id))",
			id:   maxID,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := staffClient.ReadByID(tc.id)
			if err != nil && err != sql.ErrNoRows {
				t.Fatalf("query failed, error: %s", err)
			}

			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			t.Logf("query sucessful, received: %s", jsonResult)
		})
	}
}

func TestStaffClient_ReadAll(t *testing.T) {
	t.Parallel()
	staffClient := db.NewStaffClient(testMgr.dbClient)

	staff, err := staffClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(staff, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

}

func TestStaffClient_Create(t *testing.T) {
	staffClient := db.NewStaffClient(testMgr.dbClient)

	tests := []struct {
		name    string
		staff   domain.Staff
		wantErr bool
	}{
		{
			name:    "Empty contacts entry (invalid - no subject_id)",
			staff:   domain.Staff{},
			wantErr: true,
		},
		{
			name:    "Subject 1 - contacts entry (valid - default\\blank)",
			staff:   domain.Staff{FirstName: domain.NewNullString("Jonathan"), LastName: domain.NewNullString("Jonathan")},
			wantErr: false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_staff"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := staffClient.Create(tc.staff)

			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			if tc.wantErr {
				return
			}

			if got != expectedId {
				t.Errorf("expected id: %v, got: %v", expectedId, got)
			}

			// cleanup afterwards
			if err := staffClient.DeleteByID(got); err != nil {
				t.Errorf("TestStaffClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}

func TestStaffClient_Update (t *testing.T) {
	staffClient := db.NewStaffClient(testMgr.dbClient)

	tests := []struct {
		name           		string
		id             		int64
		staff 				domain.Staff
		expectedFields 		map[string]interface{}
		wantErr        		bool
	}{ 
		{
			name:           "[1 select-one update check] id:6 (department => something): success",
			id:             6,
			staff: 			domain.Staff{Department: domain.NewNullString("something")},
			expectedFields: map[string]interface{}{"department": domain.NewNullString("something")},
			wantErr:        false,
		},
		{
			name:           "[1 idempotency check] id:6 (department => something): success",
			id:             6,
			staff: 			domain.Staff{Department: domain.NewNullString("something")},
			expectedFields: map[string]interface{}{"department": domain.NewNullString("something")},
			wantErr:        false,
		},
		{
			name:           "[1 cleanup \\ reset] id:6 (department => NEUROSCIENCES): success",
			id:             6,
			staff: 			domain.Staff{Department: domain.NewNullString("NEUROSCIENCES")},
			expectedFields: map[string]interface{}{"department": domain.NewNullString("NEUROSCIENCES")},
			wantErr:        false,
		},
		{
			name:           "[2 select-one update check] id:128 (ucsd_mail_code => ABC): success",
			id:             128,
			staff: 			domain.Staff{UCSDMailCode: domain.NewNullString("ABC")},
			expectedFields: map[string]interface{}{"ucsd_mail_code": domain.NewNullString("ABC")},
			wantErr:        false,
		},
		{
			name:           "[2 idempotency check] id:128 (ucsd_mail_code => ABC): success",
			id:             128,
			staff: 			domain.Staff{UCSDMailCode: domain.NewNullString("ABC")},
			expectedFields: map[string]interface{}{"ucsd_mail_code": domain.NewNullString("ABC")},
			wantErr:        false,
		},
		{
			name:           "[2 cleanup \\ reset] id:128 (ucsd_mail_code => null): success",
			id:             128,
			staff: 			domain.Staff{UCSDMailCode: domain.NewNullString("")},
			expectedFields: map[string]interface{}{"ucsd_mail_code": domain.NewNullString("")},
			wantErr:        false,
		},
		{
			name:           "[2 check invalid id] id:2602 (department => mathematics): err no rows",
			id:             2602,
			staff: 			domain.Staff{Department: domain.NewNullString("mathematics")},
			expectedFields: map[string]interface{}{"department": nil},
			wantErr:        true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fieldNames := make([]string, 0, len(tc.expectedFields))
			for field := range tc.expectedFields {
				fieldNames = append(fieldNames, field)
			}

			got, err := staffClient.Update(tc.id, tc.staff, fieldNames)
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			_, err = json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			if !tc.wantErr {
				ValidateQueryResponse[domain.Staff](got, tc.expectedFields, t)
			}
		})
	}
}
