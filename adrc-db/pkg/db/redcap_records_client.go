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

/*func (client redcapRecordsClient) getSubjectId(fname string, lname string, month string, year string) (int64, error) {
	SubjectId := domain.SubjectId{}

	var recordMatchSubjectIdQuery = fmt.Sprintf(`
	WITH subject AS (
		SELECT
			s.id AS subject_id
		FROM %s as s
		WHERE s.first_name = %s AND
			s.last_name = %s AND
			date_part('month', s.dob) = %s AND
			date_part('year', s.dob) = %s
	)
	SELECT
		COALESCE((SELECT subject_id FROM subject), 0) AS subject_id
	`, subjectTablename, fname, lname, month, year)

	err := client.DBClient.DB().Get(&SubjectId, recordMatchSubjectIdQuery)

	return SubjectId.SubjId.Int64, err
}*/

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
		/*first_name := record.FirstName.String
		last_name := record.LastName.String
		birth_month := record.BirthMonth.String
		birth_year := record.BirthYear.String

		subject_id, err := client.getSubjectId(first_name, last_name, birth_month, birth_year)
		if err != nil {
			return redcapRecords, fmt.Errorf("redcap get subject_id error: %s", err)
		}*/

		_, err = ProcessMultiTableInsertTxNoCommit(*tx, record, map[string][][]string{
			redcapRecordsTablename: {{"id", "id"}},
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
