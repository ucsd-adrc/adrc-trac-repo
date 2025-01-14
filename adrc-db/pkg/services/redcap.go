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

	var body []byte
	for i := 0; i < 5; i++ {
		// Send the POST request with the JSON data
		resp, err := http.Post(URL, "application/x-www-form-urlencoded", formReader)
		if err != nil {
			err = fmt.Errorf("error sending request: %s", err)
			return []byte{}, err
		}
		defer resp.Body.Close()

		// Read the response body
		body, err = io.ReadAll(resp.Body)
		if err != nil {
			err = fmt.Errorf("error reading response body: %s", err)
			return body, err
		}

		// Check if the response status is successful
		if resp.StatusCode != http.StatusOK {
			if resp.StatusCode == http.StatusServiceUnavailable {
				time.Sleep(time.Duration((1 << i) * time.Second))
				fmt.Printf("redcap get records retry attempt %d", i+1)
				continue
			}
			err = fmt.Errorf("received bad response: %d \nresponse body: %s", resp.StatusCode, string(body))
			return body, err
		}

		break
	}

	// Run regex to parse record_id from string to int
	re := regexp.MustCompile(`"record_id":\s*"(\d+)"`)
	body = re.ReplaceAll(body, []byte("\"record_id\": $1"))
	// Run regex again to add subject_id field to all records
	re = regexp.MustCompile(`}`)
	body = re.ReplaceAll(body, []byte(`,"subject_id": 0}`))
	// Run regex to remove "redcap_event_name" field
	re = regexp.MustCompile(`"redcap_event_name":\s*".*?",`)
	body = re.ReplaceAll(body, []byte(``))

	fmt.Println(string(body))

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

	// Send the POST request with the JSON data
	resp, err := http.Post(URL, "application/x-www-form-urlencoded", formReader)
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

	// Run regex to remove "redcap_event_name" field
	re := regexp.MustCompile(`,"redcap_event_name":\s*".*?"`)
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

	var body []byte
	for i := 0; i < 5; i++ {
		// Send the POST request with the JSON data
		resp, err := http.Post(URL, "application/x-www-form-urlencoded", formReader)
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
			if resp.StatusCode == http.StatusServiceUnavailable {
				time.Sleep(time.Duration((1 << i) * time.Second))
				fmt.Printf("redcap get records retry attempt %d", i+1)
				continue
			}

			err = fmt.Errorf("received bad response: %d \nresponse body: %s", resp.StatusCode, string(body))
			return body, err
		}

		break
	}

	// Run regex to parse record_id from string to int
	re := regexp.MustCompile(`"record_id":\s*"(\d+)"`)
	body = re.ReplaceAll(body, []byte("\"record_id\": $1"))
	// Run regex again to add subject_id field to all records
	re = regexp.MustCompile(`}`)
	body = re.ReplaceAll(body, []byte(`,"subject_id": 0}`))
	// Run regex to remove "redcap_event_name" field
	re = regexp.MustCompile(`"redcap_event_name":\s*".*?",`)
	body = re.ReplaceAll(body, []byte(``))

	fmt.Println(string(body))

	return body, nil
}
