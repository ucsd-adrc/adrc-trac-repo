package db

import (
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

var addendumQueryByID = `
SELECT 
  tbl_subject.id AS id, 
  tbl_subject.adrc_long_id as adrc_long_id,
  tbl_subject.dob AS dob, 
  tbl_subject.demographic_gender AS gender, 
  tbl_subject.demographic_race AS race, 
  tbl_subject.demographic_marital_status_combo AS marital_status, 
  tbl_subject.demographic_race_additional AS race_additional, 
  tbl_subject.hispanic AS hispanic, 
  tbl_subject.education_level AS education_level, 
  tbl_subject.demographic_language_1 AS language_1, 
  tbl_subject.demographic_handedness AS handedness, 
  tbl_visits.visit_coordinator AS nurse, 
  tbl_visits.uds_yr AS uds_yr, 
  Q2.address_zip AS subject_contact_address1_zip, 
  tbl_visits.exam_date AS exam 
FROM 
  (
    tbl_subject 
    LEFT JOIN tbl_visits ON tbl_subject.id = tbl_visits.id
  ) 
  LEFT JOIN (
    SELECT 
      tbl_subject_contacts.* 
    FROM 
      tbl_subject_contacts 
    WHERE 
      tbl_subject_contacts.contact_type = 'Subject'
  ) AS Q2 ON tbl_subject.id = Q2.id
WHERE tbl_subject.id = $1
ORDER BY tbl_subject.id;
`

type addendumClient struct {
	DBClient domain.DBAccessor
}

func NewAddendumClient(msc domain.DBAccessor) domain.AddendumAccessor {

	return addendumClient{
		DBClient: msc,
	}
}

func (a addendumClient) ReadByID(id int64) (domain.Addendum, error) {
	logger.DBLogger.Info("Start", "service", "addendumClient", "function", "addendumClient.ReadByID")
	addendum := domain.Addendum{}

	err := a.DBClient.DB().Get(&addendum, addendumQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error w/ addendumClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&addendum", &addendum,
			"addendumQueryByID", addendumQueryByID,
			"id", id), "error", err.Error(), "service", "addendumClient", "function", "addendumClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "addendumClient", "function", "addendumClient.ReadByID")
	return addendum, err
}
