package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectClient_ReadByID(t *testing.T) {
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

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
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectClient.ReadByID(tc.id)
			if err != nil && err != sql.ErrNoRows {
				t.Fatalf("query failed, error: %s", err)
			}

			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			if tc.id != 0 && got.ID != tc.id {
				t.Fatalf("Expected %d, received: %d", tc.id, got.ID)
			}

			t.Logf("query sucessful, received: %s", jsonResult)
		})
	}
}

func TestSubjectClient_ReadAll(t *testing.T) {
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	subjects, err := subjectClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	_, err = json.MarshalIndent(subjects, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}

	if len(subjects) == 0 {
		t.Fatalf("received no results from query")
	}
	// t.Logf("query sucessful, received: %s", jsonResult)

}

func TestSubjectClient_ReadRange(t *testing.T) {
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	var wantTotal int64
	if err := testMgr.dbClient.DB().Get(&wantTotal, "SELECT COUNT(ID) FROM tbl_subject;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT ID FROM tbl_subject ORDER BY ID DESC limit 1;"); err != nil {
		t.Fatalf("encountered error while checking id for final entry")
	}

	tests := []struct {
		name            string
		offset          int64
		limit           int64
		wantLastEvalKey int64
		wantErr         bool
	}{
		{
			name:            "Get whole table",
			offset:          0,
			limit:           0,
			wantLastEvalKey: int64(finalKey),
			wantErr:         false,
		},
		{
			name:            "Page 1-10",
			offset:          0,
			limit:           10,
			wantLastEvalKey: 10,
			wantErr:         false,
		},
		{
			name:            "Page 10-20",
			offset:          10,
			limit:           10,
			wantLastEvalKey: 20,
			wantErr:         false,
		},
		{
			name:            "Page 10-...",
			offset:          10,
			limit:           0,
			wantLastEvalKey: int64(finalKey),
			wantErr:         false,
		},
		{
			name:            "Limit > total (whole table)",
			offset:          0,
			limit:           wantTotal + 1,
			wantLastEvalKey: int64(finalKey),
			wantErr:         false,
		},
		{
			name:            "Offset (-1) treated as (0)",
			offset:          -1,
			limit:           10,
			wantLastEvalKey: 10,
			wantErr:         false,
		},
		{
			name:            "Invalid limit (-1)",
			offset:          0,
			limit:           -1,
			wantLastEvalKey: 0,
			wantErr:         true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			subjects, total, err := subjectClient.ReadRange(tc.offset, tc.limit)

			var lastEvalKey int64
			receivedLen := len(subjects)
			if receivedLen != 0 {
				lastEvalKey = subjects[len(subjects)-1].ID
			}
			// check if error is expected
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			if total != wantTotal {
				t.Errorf("expected total entries to be %d, got: %d", wantTotal, total)
			}

			wantLen := total
			if tc.limit != 0 {
				wantLen = min(tc.limit, total-tc.offset)
			}
			if tc.limit < 0 {
				wantLen = 0
			}
			if int64(receivedLen) != wantLen {
				t.Errorf("expected to receive %d entries, got: %d", wantLen, receivedLen)
			}

			if lastEvalKey != tc.wantLastEvalKey {
				t.Errorf("expected last eval key %d, got: %d", tc.wantLastEvalKey, lastEvalKey)
			}
		})
	}
}

func TestSubjectClient_Create(t *testing.T) {
	createBy := "test_SubjectClientCreate"
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	tests := []struct {
		name    string
		subject domain.Subject
		wantErr bool
	}{
		{
			name: "Jane Doe (AdrcLongId:71432, CreateDate: 06-20-20 Local)",
			subject: domain.Subject{
				CreateDate: domain.NullDate{NullTime: sql.NullTime{Valid: true, Time: time.Date(2020, 06, 20, 14, 15, 20, 0, time.Local)}},
				CreateBy:   createBy,
				ADRCLongId: 71432,
				FirstName:  "Jane",
				LastName:   "Doe",
			},
			wantErr: false,
		},
		{
			name: "John Doe ()",
			subject: domain.Subject{
				CreateBy:  createBy,
				FirstName: "John",
				LastName:  "Doe",
			},
			wantErr: false,
		},
		{
			name: "Jamie Doe (AdrcLongId:71433)",
			subject: domain.Subject{
				CreateBy:   createBy,
				ADRCLongId: 71433,
				FirstName:  "Jamie",
				LastName:   "Doe",
			},
			wantErr: false,
		},
		{
			name: "invalid AdrcLongId value (-1)",
			subject: domain.Subject{
				CreateBy:   createBy,
				ADRCLongId: -1,
				FirstName:  "Jeremy",
				LastName:   "Doe",
			},
			wantErr: true,
		},
		{
			name: "duplicate unique AdrcLongId",
			subject: domain.Subject{
				CreateBy:   createBy,
				ADRCLongId: 2,
				FirstName:  "Jacob",
				LastName:   "Doe",
			},
			wantErr: true,
		},
		{
			name: "duplicate unique field combo: (FirstName,LastName) (would not show err due to diff dob)",
			subject: domain.Subject{
				CreateBy:  createBy,
				FirstName: "2",
				LastName:  "BLANK",
			},
			wantErr: false,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			// get the expected id
			var expectedId int64
			if err := getNextID(&expectedId, "tbl_subject"); err != nil {
				t.Fatalf("getNextID: %s", err)
			}
			got, err := subjectClient.Create(tc.subject)

			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}

			if tc.wantErr {
				return
			}

			if got != expectedId {
				t.Errorf("expected: %v, got: %v", expectedId, got)
			}

			// cleanup afterwards
			if err := subjectClient.DeleteByID(got); err != nil {
				t.Errorf("TestSubjectClient_Create cleanup step error on DeleteByID: %s", err)
			}

		})
	}
}

// func TestSubjectClient_DeleteByID(t *testing.T) {
// 	subjectClient := db.NewSubjectClient(testMgr.dbClient)

// 	tests := []struct {
// 		name string
// 		id   int64
// 	}{
// 		{
// 			name: "valid (id=-1)",
// 			id:   -1,
// 		},
// 		{
// 			name: "valid (id=0)",
// 			id:   0,
// 		},
// 		{
// 			name: "valid (id=1)",
// 			id:   1,
// 		},
// 	}

// 	for _, tc := range tests {
// 		t.Run(tc.name, func(t *testing.T) {
// 			err := subjectClient.DeleteByID(tc.id)
// 			if err != nil {
// 				t.Fatalf("query failed, error: %s", err)
// 			}

// 			t.Logf("sucessfully deleted by ID %d", tc.id)
// 		})
// 	}
// }

// func TestSubjectClient_DeleteAll(t *testing.T) {
// 	subjectClient := db.NewSubjectClient(testMgr.dbClient)

// 	err := subjectClient.DeleteAll()
// 	if err != nil {
// 		t.Fatalf("query failed, error: %s", err)
// 	}
// }
// 	// repopulate w/ info from ADRC afterwards
// 	if _, err := testMgr.dbClient.DB().Exec("SELECT * INTO test.tbl_subject FROM adrc.tbl_subject"); err != nil {
// 		t.Fatalf("encountered error while checking id for final entry")
// 	}
// }
