package db_test

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func min[T int64 | uint](a, b T) T {
	if a < b {
		return a
	}
	return b
}

func TestSubjectClient_ReadByID(t *testing.T) {
	t.Parallel()
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	tests := []struct {
		name string
		id   int64
	}{
		{
			name: "GET /subject/1",
			id:   1,
		},
		{
			name: "GET /subject/2",
			id:   2,
		},
		{
			name: "GET /subject/0",
			id:   0,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectClient.ReadByID(tc.id)
			if err != nil && err != sql.ErrNoRows {
				t.Fatalf("query failed, error: %s", err)
			}

			jsonResult, err := json.MarshalIndent(got, "", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			t.Logf("query sucessful, received: %s", jsonResult)
		})
	}
}

func TestSubjectClient_ReadAll(t *testing.T) {
	t.Parallel()
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	subjects, err := subjectClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(subjects, "", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

}

func TestSubjectClient_ReadRange(t *testing.T) {
	subjectClient := db.NewSubjectClient(testMgr.dbClient)
	createBy := "test_SubjectClientCreate"
	if err := subjectClient.DeleteAll(); err != nil {
		t.Fatalf("encountered error while clearing table first, err: %s", err)
	}

	for i := 0; i < 20; i++ {
		_, err := subjectClient.Create(domain.Subject{
			CreateBy:  createBy,
			FirstName: fmt.Sprintf("%d", i),
			LastName:  "",
		})
		if err != nil {
			t.Fatalf("encountered error while initializing table with subjects (%02d/20): %s", i, err)
		}
	}

	var wantTotal int64
	if err := testMgr.dbClient.DB().Get(&wantTotal, "SELECT COUNT(ID) FROM tbl_subject;"); err != nil {
		t.Fatalf("encountered error while checking total number of entries in table")
	}

	finalKey := 0
	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_subject ORDER BY id DESC limit 1;"); err != nil {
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
	if err := subjectClient.DeleteAll(); err != nil {
		t.Fatalf("encountered error while clearing table first, err: %s", err)
	}

	tests := []struct {
		name    string
		subject domain.Subject
		wantId  int64
		wantErr bool
	}{
		{
			name: "Jane Doe (RegtryId:1, CreateDate: 06-20-20 Local)",
			subject: domain.Subject{
				CreateDate: time.Date(2020, 06, 20, 14, 15, 20, 0, time.Local),
				CreateBy:   createBy,
				RegtryId:   1,
				FirstName:  "Jane",
				LastName:   "Doe",
			},
			wantId:  1,
			wantErr: false,
		},
		{
			name: "John Doe ()",
			subject: domain.Subject{
				CreateBy:  createBy,
				FirstName: "John",
				LastName:  "Doe",
			},
			wantId:  2,
			wantErr: false,
		},
		{
			name: "Jamie Doe (RegtryId:2)",
			subject: domain.Subject{
				CreateBy:  createBy,
				RegtryId:  2,
				FirstName: "Jamie",
				LastName:  "Doe",
			},
			wantId:  3,
			wantErr: false,
		},
		// {
		// 	name: "invalid RegtryId value (0)",
		// 	subject: domain.Subject{
		// 		CreateBy:  createBy,
		// 		RegtryId:  0,
		// 		FirstName: "Jeremy",
		// 		LastName:  "Doe",
		// 	},
		// 	wantId:  -1,
		// 	wantErr: true,
		// },
		{
			name: "duplicate unique RegtryId",
			subject: domain.Subject{
				CreateBy:  createBy,
				RegtryId:  1,
				FirstName: "Jacob",
				LastName:  "Doe",
			},
			wantId:  -1,
			wantErr: true,
		},
		{
			name: "duplicate unique field combo: (FirstName,LastName)",
			subject: domain.Subject{
				CreateBy:  createBy,
				FirstName: "Jane",
				LastName:  "Doe",
			},
			wantId:  -1,
			wantErr: true,
		},
		{
			name: "invalid field type (too long): middle_name",
			subject: domain.Subject{
				CreateBy:   createBy,
				FirstName:  "123456789012345678901234567890123456789012345678901",
				MiddleName: "ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXY",
				LastName:   "0         1         2         3         4         5",
			},
			wantId:  -1,
			wantErr: true,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := subjectClient.Create(tc.subject)
			if (err != nil) != tc.wantErr {
				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
				return
			}
			if got != tc.wantId {
				t.Errorf("expected: %v, got: %v", tc.wantId, got)
			}
		})
	}
}

func TestSubjectClient_DeleteByID(t *testing.T) {
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	tests := []struct {
		name string
		id   int64
	}{
		{
			name: "valid (id=-1)",
			id:   -1,
		},
		{
			name: "valid (id=0)",
			id:   0,
		},
		{
			name: "valid (id=1)",
			id:   1,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			err := subjectClient.DeleteByID(tc.id)
			if err != nil {
				t.Fatalf("query failed, error: %s", err)
			}

			t.Logf("sucessfully deleted by ID %d", tc.id)
		})
	}
}

func TestSubjectClient_DeleteAll(t *testing.T) {
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	err := subjectClient.DeleteAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}
}
