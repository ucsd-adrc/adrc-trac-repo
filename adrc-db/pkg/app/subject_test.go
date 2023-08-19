package app_test

import (
	"fmt"
	"os"
	"strconv"
	"testing"
	"time"

	"github.com/go-sql-driver/mysql"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/app"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/msclient"
)

func initTest() (domain.SubjectAccessor, error) {
	var subjectClient domain.SubjectAccessor

	port, err := strconv.Atoi(os.Getenv("MYSQL_PORT"))
	if err != nil {
		return subjectClient, fmt.Errorf("Invalid port supplied, expected a number value")
	}
	addr := fmt.Sprintf("%s:%d", os.Getenv("MYSQL_HOST"), port)
	msClient, err := msclient.New(mysql.Config{
		User:   os.Getenv("MYSQL_USER"),
		Passwd: os.Getenv("MYSQL_PASSWORD"),
		Net:    "tcp",
		Addr:   addr,
		DBName: os.Getenv("MYSQL_DATABASE"),
	})

	if err != nil {
		return subjectClient, fmt.Errorf("Failed to connect to database")
	}

	subjectClient = app.NewSubjectClient(msClient)

	return subjectClient, nil
}

func TestGet(t *testing.T) {
	t.Parallel()

	subjectClient, err := initTest()
	if err != nil {
		t.Fatal(err)
	}

	_, err = subjectClient.GetByID(1)
	if err != nil {
		t.Fatalf("query failed, reason: %s", err)
	}

}

func Test_Create(t *testing.T) {
	s, err := initTest()
	if err != nil {
		t.Fatal(err)
	}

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
				Initial:    "J.D",
			},
			want:    -1,
			wantErr: true,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, err := s.Create(tt.subject)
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
