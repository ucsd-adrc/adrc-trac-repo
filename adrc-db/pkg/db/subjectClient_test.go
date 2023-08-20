package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestGetByID(t *testing.T) {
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

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, err := subjectClient.GetByID(tt.id)
			if err != nil {
				if err != sql.ErrNoRows {
					t.Fatalf("query failed, reason: %s", err)
				}
				t.Logf("query returned empty set: {}")
				return
			}

			jsonResult, err := json.MarshalIndent(got, "", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, reason: %s", err)
			}

			t.Logf("query sucessful, received: %s", jsonResult)
		})
	}
}

func TestGetAll(t *testing.T) {
	t.Parallel()
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	subjects, err := subjectClient.GetAll()
	if err != nil {
		t.Fatalf("query failed, reason: %s", err)
	}

	jsonResult, err := json.MarshalIndent(subjects, "", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, reason: %s", err)
	}
	t.Logf("query sucessful, received: %s", jsonResult)

}

func Test_Create(t *testing.T) {
	subjectClient := db.NewSubjectClient(testMgr.dbClient)

	tests := []struct {
		name    string
		subject domain.Subject
		want    int64
		wantErr bool
	}{
		{
			name: "Jane Doe (RegtryId:1, CreateDate: 06-20-20 Local)",
			subject: domain.Subject{
				CreateDate: time.Date(2020, 06, 20, 14, 15, 20, 0, time.Local),
				CreateBy:   "test_SubjectClientCreate",
				RegtryId:   1,
				FirstName:  "Jane",
				LastName:   "Doe",
			},
			want:    1,
			wantErr: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, err := subjectClient.Create(tt.subject)
			if (err != nil) != tt.wantErr {
				t.Errorf("subjectClient.Create() error = %v, wantErr %v", err, tt.wantErr)
				return
			}
			if got != tt.want {
				t.Errorf("subjectClient.Create() = %v, want %v", got, tt.want)
			}
		})
	}
}
