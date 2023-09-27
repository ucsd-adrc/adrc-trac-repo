package api_test

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"testing"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

type TestManager struct {
	dbClient domain.DBAccessor
	r        *chi.Mux
	v        *validator.Validate
}

var testMgr TestManager

func TearDown() {
	testMgr.dbClient.Close()
}

func Setup() {
	testMgr.dbClient = db.InitializeMySqlClient(true)
	testMgr.v = api.InitializeValidator()
	testMgr.r = api.InitializeRouter(testMgr.dbClient, testMgr.v)
}

func TestMain(m *testing.M) {
	Setup()
	exit := m.Run()
	TearDown()
	os.Exit(exit)
}

func GeneratePatchRequest[T any](fields []string, data *T, endpoint string, t *testing.T) *http.Request {
	structValues := reflect.ValueOf(data).Elem()
	structTypes := structValues.Type()

	payloadMap := make(map[string]interface{})
	for _, field := range fields {
		for i := 0; i < structTypes.NumField(); i++ {
			dbTag := structTypes.Field(i).Tag.Get("json")
			if dbTag == field {
				if structTypes.Field(i).Type == reflect.TypeOf(domain.NullDate{}) {
					nullDate := structValues.Field(i).Interface().(domain.NullDate)
					if nullDate.Valid {
						payloadMap[field] = nullDate.Time.Format(time.DateOnly)
					} else {
						payloadMap[field] = ""
					}
					break
				}
				payloadMap[field] = structValues.Field(i).Interface()
				break
			}
		}
	}

	payload, err := json.Marshal(payloadMap)
	if err != nil {
		t.Fatalf("issue encountered while generating payload: %s", err)
	}

	req := httptest.NewRequest("PATCH", endpoint, bytes.NewReader(payload))
	req.Header.Set("content-type", "application/json")

	return req
}
