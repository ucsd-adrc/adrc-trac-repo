package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectDemographicsSelectClause = `
SELECT
	id,
	dob,
	demographic_sex_at_birth,
	demographic_gender,
	demographic_marital_status_combo,
	demographic_handedness,
	subject_occupation,
	veteran,
	demographic_race,
	demographic_race_additional,
	hispanic,
	demographic_country_origin,
	education_level,
	education_comment,
	demographic_language_1,
	demographic_language_1_degree,
	demographic_language_2,
	demographic_language_2_degree,
	demographic_language_3,
	demographic_language_3_degree,
	demographic_language_testing,
	demographic_language_caregiver,
	subject_contact_type
`

var subjectDemographicsQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", subjectDemographicsSelectClause, subjectTablename, orderClause)
var subjectDemographicsQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, subjectTablename)
var subjectDemographicsQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, subjectTablename)

type subjectDemographicsClient struct {
	DBClient domain.DBAccessor
}

// ReadByID implements domain.SubjectDecomgraphicsAccessor.
// Return subjectDemographics entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client subjectDemographicsClient) ReadByID(id int64) ([]domain.SubjectDemographics, error) {
	demographics := []domain.SubjectDemographics{}

	err := client.DBClient.DB().Select(&demographics, subjectDemographicsQueryByID, id)

	return demographics, err
}

func NewSubjectDemographicsClient(msc domain.DBAccessor) domain.SubjectDemographicsAccessor {
	return subjectDemographicsClient{
		DBClient: msc,
	}
}

func (client subjectDemographicsClient) GetTableCount() (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, subjectDemographicsQueryCount)

	return count, err
}

func (client subjectDemographicsClient) GetMaxID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, subjectDemographicsQueryMaxID)

	return id, err
}
