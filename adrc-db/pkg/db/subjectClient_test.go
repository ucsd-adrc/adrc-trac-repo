package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestSubjectClient_GetByID(t *testing.T) {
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
			got, err := subjectClient.GetByID(tc.id)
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

func TestSubjectClient_GetAll(t *testing.T) {
	t.Parallel()
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	subjects, err := subjectClient.GetAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	jsonResult, err := json.MarshalIndent(subjects, "", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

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
			name: "Jane Doe (RegtryId:True, CreateDate: 06-20-20 Local)",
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
			name: "Jamie Doe (RegtryId:True)",
			subject: domain.Subject{
				CreateBy:  createBy,
				RegtryId:  1,
				FirstName: "Jamie",
				LastName:  "Doe",
			},
			wantId:  3,
			wantErr: false,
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
