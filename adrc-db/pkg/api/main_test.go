package api_test

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"strings"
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
	testMgr.dbClient = db.InitializePGSqlClient(true)
	testMgr.v = api.InitializeValidator()
	testMgr.r = api.InitializeRouter(testMgr.dbClient, testMgr.v)
}

func TestMain(m *testing.M) {
	Setup()
	exit := m.Run()
	TearDown()
	os.Exit(exit)
}

var testDate = time.Date(2023, 5, 18, 0, 0, 0, 0, time.UTC)
var currDate, _ = time.Parse(time.DateOnly, time.Now().UTC().Format(time.DateOnly))

func GenerateExpectedGetBody[T any](client domain.ClientAccessor[T], id int64, t *testing.T) string {
	data, err := client.ReadByID(id)
	if err != nil {
		if err == sql.ErrNoRows {
			return string(`{"data":[]}`)
		}
		t.Fatalf("generateExpectedGetBody: issue encountered while reading from DB: %s", err)
	}

	response, err := json.Marshal(domain.GetRenderer([]T{data}))
	if err != nil {
		t.Fatalf("generateExpectedGetBody: issue encountered while encoding into JSON: %s", err)
	}

	return string(response)
}

func ValidateHandlerResponse(tc handlerTestCase, t *testing.T) {
	res := tc.rec.Result()
	defer res.Body.Close()

	if !reflect.DeepEqual(res.Header, tc.expectedHeader) {
		t.Errorf("expected header: %s\ngot: %s", tc.expectedHeader, res.Header)
	}

	var data []byte
	data, err := io.ReadAll(res.Body)
	if err != nil {
		t.Errorf("expected no errors while reading response body, got: %v", err)
	}

	got := strings.TrimSpace(string(data))
	if string(got) != tc.expectedBody {
		t.Errorf("expected body: %s\ngot: %s", tc.expectedBody, got)
	}
}

func ValidateHandlerResponseV2[T any](tc handlerTestCase, t *testing.T) {
	res := tc.rec.Result()
	defer res.Body.Close()

	if !reflect.DeepEqual(res.Header, tc.expectedHeader) {
		t.Errorf("expected header: %s\ngot: %s", tc.expectedHeader, res.Header)
	}

	var data []byte
	data, err := io.ReadAll(res.Body)
	if err != nil {
		t.Errorf("expected no errors while reading response body, got: %v", err)
	}

	var got, exp struct {
		Data []T
	}
	if parseErr := json.Unmarshal([]byte(tc.expectedBody), &exp); parseErr != nil {
		t.Errorf("expected no errors while parsing expected body, got: %v", parseErr)
	}

	if parseErr := json.Unmarshal(data, &got); parseErr != nil {
		t.Errorf("expected no errors while parsing response body, got: %v", parseErr)
	}
	if validErr := testMgr.v.Struct(got); validErr != nil {
		t.Errorf("expected no errors while validating response body, got: %v", validErr)
	}

	if len(got.Data) != len(exp.Data) {
		t.Errorf("expected %d entries, got: %d", len(exp.Data), len(got.Data))
	}

	for i := 0; i < len(got.Data); i++ {
		gotValues := reflect.ValueOf(got.Data[i])
		expValues := reflect.ValueOf(exp.Data[i])
		for j := 0; j < gotValues.NumField(); j++ {
			fieldName := gotValues.Type().Field(j).Name
			gotField := gotValues.Field(j)
			expField := expValues.Field(j)

			if !gotField.Equal(expField) {
				t.Errorf("\nData[%d].%s\n%-10s: %v\n%-10s: %v", i, fieldName, "expected", expField, "got", gotField)
			}
		}
	}
}

func GenerateRangeResponse[T any](expectedSubjects []T, expectedOffset int64, expectedTotal int64, t *testing.T) string {
	response, err := json.Marshal(struct {
		Data   []T   `json:"data"`
		Offset int64 `json:"offset"`
		Total  int64 `json:"total"`
	}{
		Data:   expectedSubjects,
		Offset: expectedOffset,
		Total:  expectedTotal,
	})
	if err != nil {
		t.Fatalf("issue encountered while generating expected repsonse: %s", err)
	}

	return string(response)
}

func GenerateGetRequest(offset int64, limit int64, t *testing.T) *http.Request {
	req := httptest.NewRequest("GET", "/subject/", nil)
	query := req.URL.Query()
	query.Add("offset", fmt.Sprintf("%d", offset))
	query.Add("limit", fmt.Sprintf("%d", limit))
	req.URL.RawQuery = query.Encode()
	return req
}

func GeneratePostRequest(data any, endpoint string, t *testing.T) *http.Request {
	payload, err := json.Marshal(data)
	if err != nil {
		t.Fatalf("issue encountered while generating payload: %s", err)
	}

	req := httptest.NewRequest("POST", endpoint, bytes.NewReader(payload))
	req.Header.Set("content-type", "application/json")

	return req
}

func GeneratePatchRequest[T any](fields []string, data *T, endpoint string, t *testing.T) *http.Request {
	payloadMap := GenerateRequestPayloadMap[T](fields, data)
	payload, err := json.Marshal(payloadMap)
	if err != nil {
		t.Fatalf("issue encountered while generating payload: %s", err)
	}

	req := httptest.NewRequest("PATCH", endpoint, bytes.NewReader(payload))
	req.Header.Set("content-type", "application/json")

	return req
}

func GenerateRequestPayloadMap[T any](fields []string, data *T) map[string]interface{} {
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

	return payloadMap
}

func GenerateRequest(endpoint string, method string, payloadMap map[string]interface{}, params map[string]string, t *testing.T) *http.Request {
	return GenerateRequestV2(endpoint, method, payloadMap, params, map[string]string{}, t)
}

func GenerateRequestV2(endpoint string, method string, payloadMap map[string]interface{}, params map[string]string, headers map[string]string, t *testing.T) *http.Request {
	payload, err := json.Marshal(payloadMap)
	if err != nil {
		t.Fatalf("GenerateRequest: issue encountered while generating payload: %s", err)
	}

	ctx := chi.NewRouteContext()
	for k, v := range params {
		ctx.URLParams.Add(k, v)
	}

	req := httptest.NewRequest(method, endpoint, bytes.NewReader(payload))
	req.Header.Set("content-type", "application/json")

	for key, value := range headers {
		req.Header.Set(key, value)
	}

	return req.WithContext(context.WithValue(req.Context(), chi.RouteCtxKey, ctx))
}

func ValidateHandlerResponseV3[T any](res *http.Response, expectedMap map[string]interface{}, expectedErr bool, t *testing.T) {
	ValidateHandlerResponseV4[T](res, expectedMap, expectedErr, false, t)
}

func ValidateHandlerResponseV4[T any](res *http.Response, expectedMap map[string]interface{}, expectedErr bool, expectedEmpty bool, t *testing.T) {
	ValidateHandlerResponseV5[T](res, expectedMap, expectedErr, expectedEmpty, true, t)
}
func ValidateHandlerResponseV5[T any](res *http.Response, expectedMap map[string]interface{}, expectedErr bool, expectedEmpty bool, validateHeader bool, t *testing.T) {
	// Validate HTTP repsonse headers first
	if validateHeader && !reflect.DeepEqual(res.Header, jsonHeader) {
		t.Errorf("expected header: %s\ngot: %s", jsonHeader, res.Header)
	}

	// Attempt to read response body
	var data []byte
	data, err := io.ReadAll(res.Body)
	if err != nil {
		t.Errorf("unexpected error while reading response body, got: %v", err)
	}

	// handle errors first
	if res.StatusCode != 200 && res.StatusCode != 201 {
		var errMsg struct {
			Status string
			Error  string
		}
		parseErrMsgErr := json.Unmarshal(data, &errMsg)
		if (parseErrMsgErr == nil) != expectedErr {
			t.Errorf("expected error: %t, got: %v", expectedErr, errMsg)
		}

		return
	}

	// Attempt to parse response body as JSON
	var gotEntry struct {
		Data T
	}
	var gotData struct {
		Data []T
	}
	var postResp struct {
		ID int64
	}

	parseEntryErr := json.Unmarshal(data, &gotEntry)
	parseDataErr := json.Unmarshal(data, &gotData)
	parsePostErr := json.Unmarshal(data, &postResp)

	if parseEntryErr == nil && isNotDefault(gotEntry.Data) {
		gotData.Data = []T{gotEntry.Data}
	} else if parseDataErr == nil && isNotDefault(gotData.Data) && res.StatusCode != 201 {
		// pass
		// only if attempts to parse as []T did not fail
		// AND if not default data []{...}
		// AND if not detected as POST response ([]{} counts as non-default)
	} else if parsePostErr == nil && isNotDefault(postResp) {
		// dynamically populate the "ID" field of generic T
		// -- relies on faith that ID exists in all fields
		var responseStruct T
		idFieldName := "ID"
		idField := reflect.ValueOf(&responseStruct).Elem().FieldByName(idFieldName)
		if !idField.IsValid() && !idField.CanSet() {
			t.Errorf("expected field [%s] not found in type [%T]", idFieldName, responseStruct)
		}
		idField.SetInt(postResp.ID)

		// place the generated struct using parsed ID from response into
		// list of entries to get validated
		gotData.Data = []T{responseStruct}
	} else {
		t.Errorf("unknown json response format, got: %v", data)

	}

	// Attempt to validate struct
	if validErr := testMgr.v.Struct(gotData); validErr != nil {
		t.Errorf("unexpected errors while validating response body, got: %v", validErr)
	}

	// Validate that empty response was not expected
	if expectedEmpty != (len(expectedMap) > 0 && len(gotData.Data) == 0) {
		t.Errorf("expected empty response: [%t], received: %s", expectedEmpty, data)
	}

	// Basically db_test package's ValidateQueryResponse for each entry received
	for _, got := range gotData.Data {
		responseValue := reflect.ValueOf(got)

		// use a map to track the payload fields that got validated
		validatedFields := make(map[string]bool)
		for fieldName := range expectedMap {
			validatedFields[fieldName] = false
		}

		gotFields := make(map[string]interface{})
		flattenStruct(responseValue, gotFields)
		for fieldName, gotValue := range gotFields {
			expectedValue, ok := expectedMap[fieldName]
			if !ok {
				continue // skip if not included in payload
			}

			if !reflect.DeepEqual(gotValue, expectedValue) {
				t.Errorf("field %s: expected %T<%v>, got %T<%v>", fieldName, expectedValue, expectedValue, gotValue, gotValue)
			}

			// update map to indiate that the field got validated
			validatedFields[fieldName] = true
		}

		// verify entire payload was validated
		for fieldName, wasValidated := range validatedFields {
			if !wasValidated {
				t.Errorf("missing expected field: %s", fieldName)
			}
		}
	}
}

func flattenStruct(v reflect.Value, flattened map[string]interface{}) {
	t := v.Type()

	for i := 0; i < v.NumField(); i++ {
		fieldValue := v.Field(i)
		fieldType := t.Field(i)

		// flatten by recursively calling on struct fields
		if fieldValue.Kind() == reflect.Struct {
			flattenStruct(fieldValue, flattened)
		}

		// otherwise, retrieve json tag to build the flattened map {json: value}
		fieldName := fieldType.Tag.Get("db")
		if fieldName == "" {
			fieldName = fieldType.Tag.Get("json")
		}
		if fieldName != "" {
			flattened[fieldName] = fieldValue.Interface()
		}
	}
}

func getNextID(dest interface{}, tableName string) error {
	query := `
		SELECT last_value + increment_by
		FROM pg_sequences
		WHERE sequencename = $1 AND schemaname = 'test';
	`
	sequenceName := fmt.Sprintf(`%s_id_seq`, tableName)
	return testMgr.dbClient.DB().Get(dest, query, sequenceName)
}

func isNotDefault(Data interface{}) bool {
	dataValue := reflect.ValueOf(Data)

	// handle slices: check for any non-default entries
	if dataValue.Kind() == reflect.Slice {
		// empty slice if fine
		if dataValue.Len() == 0 {
			return true
		}

		for i := 0; i < dataValue.Len(); i++ {
			dataEntry := dataValue.Index(i)
			if dataEntry.IsValid() && !dataEntry.IsZero() {
				return true
			}
		}

		// only contains default values within
		return false
	}

	// handle any other types
	return dataValue.IsValid() && !dataValue.IsZero()
}

func findInsertTable[T any](got map[string]interface{}) (string, error) {
	objTypes := reflect.TypeOf(*new(T))

	tagTableMap := make(map[string]string)
	for i := 0; i < objTypes.NumField(); i++ {
		field := objTypes.Field(i)
		tagTableMap[field.Tag.Get("json")] = field.Tag.Get("tbl")
	}

	for fieldName := range got {
		if !reflect.ValueOf(got[fieldName]).IsZero() {
			return tagTableMap[fieldName], nil
		}
	}

	return "", fmt.Errorf("findTbl: no non-null to bind to")
}
