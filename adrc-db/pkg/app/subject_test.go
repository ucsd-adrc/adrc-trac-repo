package app_test

import (
	"database/sql"
	"encoding/json"
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/app"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestGetByID(t *testing.T) {
	t.Parallel()
	subjectClient := app.NewSubjectClient(testMgr.dbClient)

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
	subjectClient := app.NewSubjectClient(testMgr.dbClient)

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
	subjectClient := app.NewSubjectClient(testMgr.dbClient)

	tests := []struct {
		name    string
		subject domain.Subject
		want    int64
		wantErr bool
	}{
		{
			name: "create_jane_doe",
			subject: domain.Subject{
				ID:         1,
				CreateDate: time.Now(),
				CreateBy:   "test_create",
				RegtryId:   1,
				FirstName:  "Jane",
				MiddleName: "",
				LastName:   "Doe",
				Initial:    "JD",
			},
			want:    -1,
			wantErr: true,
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
