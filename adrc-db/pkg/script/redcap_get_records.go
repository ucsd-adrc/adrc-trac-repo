package script

import (
	"bytes"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"regexp"
)

func RedcapGetRecords() ([]byte, error) {
	// Define the API endpoint
	URL := "https://redcap.ucsd.edu/api/"

	// Create a map with the data you want to send in the POST request
	requestData := map[string]string{
		"token":                  "token",
		"content":                "record",
		"action":                 "export",
		"format":                 "json",
		"type":                   "flat",
		"csvDelimiter":           "",
		"rawOrLabel":             "raw",
		"rawOrLabelHeaders":      "raw",
		"exportCheckboxLabel":    "false",
		"exportSurveyFields":     "false",
		"exportDataAccessGroups": "false",
		"returnFormat":           "json",
	}

	// Convert the map to form
	form := url.Values{}
	form.Add("token", requestData["token"])
	form.Add("content", requestData["content"])
	form.Add("action", requestData["action"])
	form.Add("format", requestData["format"])
	form.Add("type", requestData["type"])
	form.Add("csvDelimiter", requestData["csvDelimiter"])
	form.Add("rawOrLabel", requestData["rawOrLabel"])
	form.Add("rawOrLabelHeaders", requestData["rawOrLabelHeaders"])
	form.Add("exportCheckboxLabel", requestData["exportCheckboxLabel"])
	form.Add("exportSurveyFields", requestData["exportSurveyFields"])
	form.Add("exportDataAccessGroups", requestData["exportDataAccessGroups"])
	form.Add("returnFormat", requestData["returnFormat"])
	formReader := bytes.NewReader([]byte(form.Encode()))

	// Send the POST request with the JSON data
	resp, err := http.Post(URL, "application/x-www-form-urlencoded", formReader)
	if err != nil {
		fmt.Println("Error sending request:", err)
		return []byte{}, err
	}
	defer resp.Body.Close()

	// Read the response body
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		fmt.Println("Error reading response body:", err)
		return body, err
	}

	// Check if the response status is successful
	if resp.StatusCode != http.StatusOK {
		fmt.Println("Received bad response:", resp.StatusCode)
		fmt.Println("Response body:", string(body))
		return body, err
	}

	// Run regex to parse record_id from string to int
	re := regexp.MustCompile(`"record_id":\s*"(\d+)"`)
	body = re.ReplaceAll(body, []byte("\"record_id\": $1"))

	fmt.Println(string(body))

	return body, nil
}
