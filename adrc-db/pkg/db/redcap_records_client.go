package db

import (
	"bytes"
	"encoding/json"
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/script"
)

const redcapRecordsTablename = `tbl_redcap_registry_records`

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

	// Run insert query
	tx := client.DBClient.DB().MustBegin()

	for _, record := range redcapRecords {
		_, err = ProcessMultiTableInsertTxNoCommit(*tx, record, map[string][][]string{
			redcapRecordsTablename: {{"record_id", "record_id"}},
		}, false)
		if err != nil {
			return oldRedcapRecords, fmt.Errorf("redcapRecordsClient.Create: %s", err)
		}
	}

	if err := tx.Commit(); err != nil {
		return oldRedcapRecords, fmt.Errorf("MultiTable COMMIT error: %s", err)
	}

	return client.GetRecords()
}
