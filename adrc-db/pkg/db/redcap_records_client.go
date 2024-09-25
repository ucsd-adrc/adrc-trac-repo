package db

import (
	"bytes"
	"encoding/json"
	"fmt"
	"reflect"
	"strings"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/script"
)

const redcapRecordsTablename = `tbl_redcap_records`

var redcapRecordsQueryAll = fmt.Sprintf("SELECT * FROM %s\n%s", redcapRecordsTablename, orderClause)
var redcapRecordsLatestModitifed = fmt.Sprintf("SELECT MAX(last_modified) AS latest_modified FROM %s", redcapRecordsTablename)

type redcapRecordsClient struct {
	DBClient domain.DBAccessor
}

func NewRedcapRecordsClient(msc domain.DBAccessor) domain.RedcapRecordsAccessor {
	return redcapRecordsClient{
		DBClient: msc,
	}
}

func (client redcapRecordsClient) GetRecords() ([]domain.RedcapRecords, error) {
	redcapRecords := []domain.RedcapRecords{}

	err := client.DBClient.DB().Select(&redcapRecords, redcapRecordsQueryAll)

	return redcapRecords, err
}

func (client redcapRecordsClient) getLatestModified() (domain.NullString, error) {
	latestModifiedDate := domain.LatestModifiedDate{}

	err := client.DBClient.DB().Get(&latestModifiedDate, redcapRecordsLatestModitifed)

	return latestModifiedDate.LatestModified, err
}

func (client redcapRecordsClient) IngestRecords() ([]domain.RedcapRecords, error) {
	redcapRecords := []domain.RedcapRecords{}

	// Get the records currently in the db
	oldRedcapRecords, err := client.GetRecords()
	if err != nil {
		return redcapRecords, fmt.Errorf("redcap get old records error: %s", err)
	}

	// Get the latest modified date
	latest_modified, err := client.getLatestModified()
	if err != nil {
		return redcapRecords, fmt.Errorf("redcap get latest modified date error: %s", err)
	}

	// Get the response body from the POST request to Redcap
	body, err := script.RedcapGetRecords(latest_modified.String)
	if err != nil {
		return oldRedcapRecords, fmt.Errorf("redcap POST error: %s", err)
	}

	// Unmarshal body into an array of redcapRecords
	d := json.NewDecoder(bytes.NewReader(body))
	//d.DisallowUnknownFields()

	if parseErr := d.Decode(&redcapRecords); parseErr != nil {
		return oldRedcapRecords, fmt.Errorf("redcap records body decode error: %s", parseErr)
	}

	// Insert query
	structTypes := reflect.TypeOf(domain.RedcapRecords{})
	structValues := reflect.ValueOf(domain.RedcapRecords{})

	var (
		fields   []string
		bindVars []string
	)

	for index := 0; index < structTypes.NumField(); index++ {
		tags := structTypes.Field(index).Tag
		dbTag := tags.Get("json")
		valTag := tags.Get("validate")
		if valTag == "isdefault" || (valTag == "omitempty" && structValues.Field(index).IsZero()) {
			continue
		}

		fields = append(fields, fmt.Sprintf("\"%s\"", dbTag))
		bindVars = append(bindVars, ":"+dbTag)
	}

	fieldList := strings.Join(fields, ",")
	bindVarList := strings.Join(bindVars, ",")
	insertQuery := fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s) ON CONFLICT (record_id) DO NOTHING", redcapRecordsTablename, fieldList, bindVarList)

	// Run insert query
	tx := client.DBClient.DB().MustBegin()

	for _, record := range redcapRecords {
		if _, err := tx.NamedExec(insertQuery, record); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return oldRedcapRecords, fmt.Errorf("contactsClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return oldRedcapRecords, fmt.Errorf("contactsClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return oldRedcapRecords, fmt.Errorf("contactsClient.Create commit transaction error: %s", commitErr)
	}

	return client.GetRecords()
}
