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

func RedcapGetRecords(last_modified string, project_type string) ([]byte, error) {
	// Define the API endpoint
	URL := os.Getenv("REDCAP_API_BASE_URL")
	registry_token := os.Getenv("REDCAP_REGISTRY_API_TOKEN")
	screening_token := os.Getenv("REDCAP_SCREENING_API_TOKEN")

	// parse last modified date into "YYYY-MM-DD HH:MM:SS"
	formattedTime := ""

	if last_modified != "" {
		parsedTime, err := time.Parse(time.RFC3339, last_modified)
		if err != nil {
			err = fmt.Errorf("error parsing date: %s", err)
			return []byte{}, err
		}
		formattedTime = parsedTime.Format("2006-01-02 15:04:05")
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
	body, err := sendPostRequest(URL, "application/x-www-form-urlencoded", formReader)
	if err != nil {
		return body, err
	}

	// Run regex to parse record_id from string to int
	re := regexp.MustCompile(`"record_id":\s*"(\d+)"`)
	body = re.ReplaceAll(body, []byte("\"record_id\": $1"))
	// Run regex again to add subject_id field to all records
	re = regexp.MustCompile(`}`)
	body = re.ReplaceAll(body, []byte(`,"subject_id": 0}`))
	// Run regex to remove "redcap_event_name" field
	re = regexp.MustCompile(`,"redcap_event_name":\s*".*?","redcap_repeat_instrument":\s*".*?","redcap_repeat_instance":\s*".*?"`)
	body = re.ReplaceAll(body, []byte(``))

	//fmt.Println(string(body))

	return body, nil
}

func RedcapGetRecordIds(project_type string) ([]byte, error) {
	// Define the API endpoint
	URL := os.Getenv("REDCAP_API_BASE_URL")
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
		"fields[0]":              "record_id",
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

	// Convert the map to form
	form := url.Values{}
	for k, v := range requestData {
		form.Add(k, v)
	}
	formReader := bytes.NewReader([]byte(form.Encode()))

	// send post request
	body, err := sendPostRequest(URL, "application/x-www-form-urlencoded", formReader)
	if err != nil {
		return body, err
	}

	// Run regex to remove "redcap_event_name" field
	re := regexp.MustCompile(`,"redcap_event_name":\s*".*?","redcap_repeat_instrument":\s*".*?","redcap_repeat_instance":\s*".*?"`)
	body = re.ReplaceAll(body, []byte(``))
	re = regexp.MustCompile(`{"record_id":\s*"(\d+)"}`)
	body = re.ReplaceAll(body, []byte("$1"))

	fmt.Println(string(body))

	return body, nil
}

func RedcapGetRecordsByIds(recordIds []int64, project_type string) ([]byte, error) {
	// Define the API endpoint
	URL := os.Getenv("REDCAP_API_BASE_URL")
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
	body, err := sendPostRequest(URL, "application/x-www-form-urlencoded", formReader)
	if err != nil {
		return body, err
	}

	// Run regex to parse record_id from string to int
	re := regexp.MustCompile(`"record_id":\s*"(\d+)"`)
	body = re.ReplaceAll(body, []byte("\"record_id\": $1"))
	// Run regex again to add subject_id field to all records
	re = regexp.MustCompile(`}`)
	body = re.ReplaceAll(body, []byte(`,"subject_id": 0}`))
	// Run regex to remove "redcap_event_name" field
	re = regexp.MustCompile(`,"redcap_event_name":\s*".*?","redcap_repeat_instrument":\s*".*?","redcap_repeat_instance":\s*".*?"`)
	body = re.ReplaceAll(body, []byte(``))

	//fmt.Println(string(body))

	return body, nil
}

func sendPostRequest(url string, contentType string, formContent io.Reader) ([]byte, error) {
	// Init client that retries when receiving status code between 500 and 600
	client := &http.Client{
		Transport: &retryRoundTripper{
			transport: http.DefaultTransport,
			retries:   5,
		},
	}

	// Create post request
	req, err := http.NewRequest("POST", url, formContent)
	if err != nil {
		err = fmt.Errorf("error creating request: %s", err)
		return []byte{}, err
	}

	req.Header.Set("Content-Type", contentType)

	// Send post request
	resp, err := client.Do(req)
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
