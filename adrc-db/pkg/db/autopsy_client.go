package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

var autopsyQueryByID = fmt.Sprintf(`
SELECT
	subject.id,
	subject.adrc_long_id,
	subject.first_name,
	subject.last_name,
	subject.middle_name,
	subject.dob,
	(dod-dob)/365                        AS age,
	subject.dod,
	subject.demographic_sex_at_birth,
	subject.demographic_gender,
	subject.time_died,
	subject.cause_of_death,
	subject.where_died,
	subject.death_autopsy_notes,
	subject.patient_type,
	subject.patient_type_notes,
	subject.mortuary_plans,
	contact.first_name                   AS contact_first_name,
	contact.last_name                    AS contact_last_name,
	contact.contact_type,
	contact.relationship_with_subject,
	CASE 
		WHEN contact.has_different_mailing_address 
		THEN contact.mailing_address_street1
		ELSE contact.address_street1
	END AS mailing_address_street1,
	CASE
		WHEN contact.has_different_mailing_address
		THEN contact.mailing_address_street2
		ELSE contact.address_street2
	END AS mailing_address_street2,
	CASE
		WHEN contact.has_different_mailing_address
		THEN contact.mailing_address_city
		ELSE contact.address_city
	END AS mailing_address_city, 
	CASE
		WHEN contact.has_different_mailing_address
		THEN contact.mailing_address_state
		ELSE contact.address_state
	END AS mailing_address_state, 
	CASE
		WHEN contact.has_different_mailing_address
		THEN contact.mailing_address_zip
		ELSE contact.address_zip
	END AS mailing_address_zip
FROM        %s AS subject
LEFT JOIN   %s AS contact ON subject.id = contact.subject_id
WHERE
	(
		(contact_type = 'Informant' AND autopsy_contact) 
		OR contact_type = 'Next of Kin'
	)
	AND subject_id = $1
ORDER BY
	CASE
		WHEN contact_type = 'Informant' THEN 0 
		ELSE 1
	END,
	subject.id,
	contact_type;
`, subjectTablename, contactsTablename)

type autopsyClient struct {
	DBClient domain.DBAccessor
}

func NewAutopsyClient(msc domain.DBAccessor) domain.AutopsyAccessor {
	return autopsyClient{
		DBClient: msc,
	}
}

func (a autopsyClient) ReadByID(id int64) (domain.Autopsy, error) {
	logger.DBLogger.Info("Start", "service", "autopsyClient", "function", "autopsyClient.ReadByID")

	autopsy := domain.Autopsy{}

	err := a.DBClient.DB().Get(&autopsy, autopsyQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on autopsyClient.DBClient.DB().Get()", slog.Group(
			"params",
			"autopsy", &autopsy,
			"autopsyQueryByID", autopsyQueryByID,
			"id", id), "error", err.Error(), "service", "autopsyClient", "function", "autopsyClient.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "autopsyClient", "function", "autopsyClient.ReadByID")
	return autopsy, err
}
