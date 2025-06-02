package services

import (
	"bytes"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"time"
)

type RedcapService struct {
	client *http.Client
}

// Init client that retries when receiving status code between 500 and 600
func NewRedcapService() *RedcapService {
	return &RedcapService{
		client: &http.Client{
			Transport: &retryRoundTripper{
				transport: http.DefaultTransport,
				retries:   5,
			},
		},
	}
}

func (rs *RedcapService) RedcapGetRecords(last_modified string, project_type string) ([]byte, error) {
	// Define the API endpoint
	URL := os.Getenv("REDCAP_API_BASE_URL")

	if URL == "" {
		err := fmt.Errorf("ENV var REDCAP_API_BASE_URL was not provided")
		return []byte{}, err
	}

	registry_token := os.Getenv("REDCAP_REGISTRY_API_TOKEN")
	screening_token := os.Getenv("REDCAP_SCREENING_API_TOKEN")

	// parse last modified date into "YYYY-MM-DD HH:MM:SS"
	formattedTime := ""

	var parsedLastModifiedTime time.Time
	var err error
	if last_modified != "" {
		parsedLastModifiedTime, err = time.Parse(time.RFC3339, last_modified)
		if err != nil {
			err = fmt.Errorf("error parsing date: %s", err)
			return []byte{}, err
		}
		formattedTime = parsedLastModifiedTime.Format("2006-01-02 15:04:05")
	}

	// parse ingestion accept date
	ingestion_start_date := os.Getenv("REDCAP_INGESTION_START_DATE")

	var parsedStartTime time.Time
	if ingestion_start_date != "" {
		parsedStartTime, err = time.Parse("2006-01-02 03:04PM", ingestion_start_date)
		if err != nil {
			err = fmt.Errorf("error parsing date: %s", err)
			return []byte{}, err
		}
		if parsedStartTime.After(parsedLastModifiedTime) {
			formattedTime = parsedStartTime.Format("2006-01-02 15:04:05")
		}
	}

	// Create a map with the data you want to send in the POST request
	requestData := map[string]string{
		"token":                  registry_token,
		"content":                "record",
		"action":                 "export",
		"format":                 "json",
		"type":                   "flat",
		"csvDelimiter":           "",
		"rawOrLabel":             "label",
		"rawOrLabelHeaders":      "raw",
		"exportCheckboxLabel":    "false",
		"exportSurveyFields":     "false",
		"exportDataAccessGroups": "false",
		"returnFormat":           "json",
		"filterLogic":            "[shileymarcos_adrc_registry_questionnaire_complete] = \"2\"",
		"dateRangeBegin":         formattedTime,
	}
	if project_type == "screening" {
		requestData["token"] = screening_token
		requestData["filterLogic"] = "[mri_lumbar_puncture_pet_advanced_screening_complete] = \"2\""
	}

	// Convert the map to form
	form := url.Values{}
	for k, v := range requestData {
		form.Add(k, v)
	}
	formReader := bytes.NewReader([]byte(form.Encode()))

	// send post request
	body, err := rs.sendPostRequest(URL, "application/x-www-form-urlencoded", formReader)
	if err != nil {
		return body, err
	}

	// Run regex to parse record_id from string to int
	re := regexp.MustCompile(`"record_id":\s*"(\d+)"`)
	body = re.ReplaceAll(body, []byte("\"record_id\": $1"))

	return body, nil
}

func (rs *RedcapService) RedcapGetRecordIds(project_type string) ([]byte, error) {
	// Define the API endpoint
	URL := os.Getenv("REDCAP_API_BASE_URL")

	if URL == "" {
		err := fmt.Errorf("ENV var REDCAP_API_BASE_URL was not provided")
		return []byte{}, err
	}

	registry_token := os.Getenv("REDCAP_REGISTRY_API_TOKEN")
	screening_token := os.Getenv("REDCAP_SCREENING_API_TOKEN")

	// parse ingestion accept date
	ingestion_start_date := os.Getenv("REDCAP_INGESTION_START_DATE")
	formattedTime := ""

	var parsedStartTime time.Time
	var err error
	if ingestion_start_date != "" {
		parsedStartTime, err = time.Parse("2006-01-02 03:04PM", ingestion_start_date)
		if err != nil {
			err = fmt.Errorf("error parsing date: %s", err)
			return []byte{}, err
		}
		formattedTime = parsedStartTime.Format("2006-01-02 15:04:05")
	}

	// Create a map with the data you want to send in the POST request
	requestData := map[string]string{
		"token":                  registry_token,
		"content":                "record",
		"action":                 "export",
		"format":                 "json",
		"type":                   "flat",
		"csvDelimiter":           "",
		"fields[0]":              "record_id",
		"rawOrLabel":             "label",
		"rawOrLabelHeaders":      "raw",
		"exportCheckboxLabel":    "false",
		"exportSurveyFields":     "false",
		"exportDataAccessGroups": "false",
		"returnFormat":           "json",
		"filterLogic":            "[shileymarcos_adrc_registry_questionnaire_complete] = \"2\"",
		"dateRangeBegin":         formattedTime,
	}
	if project_type == "screening" {
		requestData["token"] = screening_token
		requestData["filterLogic"] = "[mri_lumbar_puncture_pet_advanced_screening_complete] = \"2\""
	}

	// Convert the map to form
	form := url.Values{}
	for k, v := range requestData {
		form.Add(k, v)
	}
	formReader := bytes.NewReader([]byte(form.Encode()))

	// send post request
	body, err := rs.sendPostRequest(URL, "application/x-www-form-urlencoded", formReader)
	if err != nil {
		return body, err
	}

	// Run regex to extract only the record_id values
	re := regexp.MustCompile(`{"record_id":\s*"(\d+)".*?}`)
	body = re.ReplaceAll(body, []byte("$1"))

	fmt.Println(string(body))

	return body, nil
}

func (rs *RedcapService) RedcapGetRecordsByIds(recordIds []int64, project_type string) ([]byte, error) {
	// Define the API endpoint
	URL := os.Getenv("REDCAP_API_BASE_URL")

	if URL == "" {
		err := fmt.Errorf("ENV var REDCAP_API_BASE_URL was not provided")
		return []byte{}, err
	}

	registry_token := os.Getenv("REDCAP_REGISTRY_API_TOKEN")
	screening_token := os.Getenv("REDCAP_SCREENING_API_TOKEN")

	// Create a map with the data you want to send in the POST request
	requestData := map[string]string{
		"token":                  registry_token,
		"content":                "record",
		"action":                 "export",
		"format":                 "json",
		"type":                   "flat",
		"csvDelimiter":           "",
		"rawOrLabel":             "label",
		"rawOrLabelHeaders":      "raw",
		"exportCheckboxLabel":    "false",
		"exportSurveyFields":     "false",
		"exportDataAccessGroups": "false",
		"returnFormat":           "json",
		"filterLogic":            "[shileymarcos_adrc_registry_questionnaire_complete] = \"2\"",
	}
	if project_type == "screening" {
		requestData["token"] = screening_token
		requestData["filterLogic"] = "[mri_lumbar_puncture_pet_advanced_screening_complete] = \"2\""
	}

	for i, id := range recordIds {
		requestData[fmt.Sprintf("records[%d]", i)] = fmt.Sprintf("%d", id)
	}

	// Convert the map to form
	form := url.Values{}
	for k, v := range requestData {
		form.Add(k, v)
	}
	formReader := bytes.NewReader([]byte(form.Encode()))

	// send post request
	body, err := rs.sendPostRequest(URL, "application/x-www-form-urlencoded", formReader)
	if err != nil {
		return body, err
	}

	// Run regex to parse record_id from string to int
	re := regexp.MustCompile(`"record_id":\s*"(\d+)"`)
	body = re.ReplaceAll(body, []byte("\"record_id\": $1"))

	return body, nil
}

func (rs *RedcapService) sendPostRequest(url string, contentType string, formContent io.Reader) ([]byte, error) {
	// Create post request
	req, err := http.NewRequest("POST", url, formContent)
	if err != nil {
		err = fmt.Errorf("error creating request: %s", err)
		return []byte{}, err
	}

	req.Header.Set("Content-Type", contentType)

	// Send post request
	resp, err := rs.client.Do(req)
	if err != nil {
		err = fmt.Errorf("error sending request: %s", err)
		return []byte{}, err
	}
	defer resp.Body.Close()

	// Read the response body
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		err = fmt.Errorf("error reading response body: %s", err)
		return body, err
	}

	// Check if the response status is successful
	if resp.StatusCode != http.StatusOK {
		err = fmt.Errorf("received bad response: %d \nresponse body: %s", resp.StatusCode, string(body))
		return body, err
	}

	return body, nil
}

type retryRoundTripper struct {
	transport http.RoundTripper
	retries   int
}

func (rt *retryRoundTripper) RoundTrip(r *http.Request) (*http.Response, error) {
	var lastErr error
	waitTime := time.Second

	for i := 0; i < rt.retries; i++ {
		resp, err := rt.transport.RoundTrip(r)
		if err != nil {
			lastErr = err
			time.Sleep(waitTime)
			waitTime *= 2
			continue
		}

		if resp.StatusCode >= 500 && resp.StatusCode < 600 {
			lastErr = fmt.Errorf("received bad response: %d", resp.StatusCode)
			resp.Body.Close()
			time.Sleep(waitTime)
			waitTime *= 2
			continue
		}

		return resp, err
	}

	return nil, lastErr
}
