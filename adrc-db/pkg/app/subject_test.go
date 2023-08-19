package app_test

import (
	"testing"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/app"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

var subjectClient = app.NewSubjectClient(testMgr.dbClient)

func TestGet(t *testing.T) {
	t.Parallel()

	_, err := subjectClient.GetByID(1)
	if err != nil {
		t.Fatalf("query failed, reason: %s", err)
	}

}

func Test_Create(t *testing.T) {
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
