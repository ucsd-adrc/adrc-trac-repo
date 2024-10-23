package db

import (
	"bytes"
	"encoding/json"
	"fmt"
	"time"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/script"
)

const redcapRecordsTablename = `tbl_redcap_registry_records`

var redcapRecordsQueryAll = fmt.Sprintf("SELECT * FROM %s\n%s", redcapRecordsTablename, orderClause)
var redcapRecordsLatestModified = fmt.Sprintf("SELECT MAX(last_modified) AS latest_modified FROM %s", redcapRecordsTablename)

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

	err := client.DBClient.DB().Get(&latestModifiedDate, redcapRecordsLatestModified)

	return latestModifiedDate.LatestModified, err
}

func (client redcapRecordsClient) getSubjectId(fname string, lname string, dob string) (int64, error) {
	SubjectId := domain.SubjectId{}

	var recordMatchSubjectIdQuery = fmt.Sprintf(`
	WITH subject AS (
		SELECT
			s.id AS subject_id
		FROM %s as s
		WHERE s.first_name = '%s' AND
			s.last_name = '%s' AND
			s.dob = '%s'
	)
	SELECT
		COALESCE((SELECT subject_id FROM subject), 0) AS subject_id
	`, subjectTablename, fname, lname, dob)

	err := client.DBClient.DB().Get(&SubjectId, recordMatchSubjectIdQuery)

	return SubjectId.SubjId.Int64, err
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
		// Extract First_Name, Last_Name, dob, to get matching subject id
		var identifier = domain.RedcapRecordsIdentifier{
			FirstName: record.FirstName,
			LastName:  record.LastName,
			Dob:       record.BirthMonth,
		}

		if identifier.Dob.String == "" {
			identifier.Dob = domain.NewNullString(time.Now().Format("2006-01-02"))
		}

		subject_id, err := client.getSubjectId(identifier.FirstName.String, identifier.LastName.String, identifier.Dob.String)
		if err != nil {
			return oldRedcapRecords, fmt.Errorf("redcap get subject_id error: %s", err)
		}

		// Create new subject with fname, lname, and dob, if subject doesn't exist in db
		if subject_id == 0 {
			tx2 := client.DBClient.DB().MustBegin()

			newIDMap, err := ProcessMultiTableInsert(*tx2, identifier, map[string][][]string{
				subjectTablename: {{"id", "id"}},
			}, false)
			if err != nil {
				return oldRedcapRecords, fmt.Errorf("longitudinalClient.Create: %s", err)
			}

			subject_id = newIDMap[subjectTablename]
		}
		record.SubjectID = subject_id

		// Insert record into redcap table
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
