package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const subjectDemographicsTablename = `tbl_subject_demographics`
const subjectDemographicsSelectClause = `
SELECT
	id,
	create_date,
	create_by,
	dob,
	COALESCE(demographic_sex_at_birth, '')			AS demographic_sex_at_birth,
	COALESCE(demographic_gender, '')				AS demographic_gender,
	COALESCE(demographic_marital_status, '')		AS demographic_marital_status,
	COALESCE(demographic_handedness, '')			AS demographic_handedness,
	COALESCE(subject_occupation, '')				AS subject_occupation,
	COALESCE(veteran, '')							AS veteran,
	COALESCE(demographic_race, '')					AS demographic_race,
	COALESCE(demographic_race_additional, '') 		AS demographic_race_additional,
	COALESCE(hispanic, '') 							AS hispanic,
	COALESCE(demographic_country_origin, '') 		AS demographic_country_origin,
	COALESCE(education_level, 0) 					AS education_level,
	COALESCE(education_comment, '') 				AS education_comment,
	COALESCE(education_potential, '') 				AS education_potential,
	COALESCE(demographic_language_1, '') 			AS demographic_language_1,
	COALESCE(demographic_language_2, '') 			AS demographic_language_2,
	COALESCE(demographic_language_3, '') 			AS demographic_language_3,
	COALESCE(demographic_language_testing, '') 		AS demographic_language_testing,
	COALESCE(demographic_language_caregiver, '') 	AS demographic_language_caregiver,
	COALESCE(subject_contact_type, '') 				AS subject_contact_type,
	COALESCE(demographic_language_1_degree, '') 	AS demographic_language_1_degree,
	COALESCE(demographic_language_2_degree, '') 	AS demographic_language_2_degree,
	COALESCE(demographic_language_3_degree, '')		AS demographic_language_3_degree
`

var subjectDemographicsQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", subjectDemographicsSelectClause, subjectDemographicsTablename, orderClause)
var subjectDemographicsQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, subjectDemographicsTablename)
var subjectDemographicsQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, subjectDemographicsTablename)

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

