package db

import (
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

var adrccontactQueryByID = `
SELECT
  tbl_subject.id AS id,
  tbl_subject.adrc_long_id AS adrc_long_id,
  qry_subject_lab_lp.adrc_visit,
  tbl_subject.dob AS dob,
  tbl_subject.create_date,
  (SELECT CONCAT(last_name, ' ', first_name, ' ', middle_name)
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Subject') AS subject_name,
  tbl_visits.uds_yr AS visit_number,
  tbl_visits.exam_date AS appointment_date,
  tbl_visits.neuro_date AS neuro_date,
  tbl_recruitment.facilitating_program_combo,
  tbl_subject_contacts.address_street1 AS address_street_1,
  tbl_subject_contacts.address_street2 AS address_street_2,
  tbl_subject_contacts.address_city AS address_city,
  tbl_subject_contacts.address_state AS address_state,
  tbl_subject_contacts.address_zip AS address_zip,
  tbl_subject_contacts.phone_primary AS home_phone,
  tbl_subject_contacts.phone_primary_mobile AS office_phone,
  tbl_subject_contacts.phone_alt AS other_phone,
  tbl_subject_contacts.email_primary AS email,
  tbl_subject.demographic_language_testing AS language_testing,
  tbl_subject.dual_language_testing_required AS dual_language_testing_required,
  tbl_visits.visit_transportation_provided AS visit_type,
  tbl_subject.demographic_language_1 AS language_1,	
  tbl_subject.demographic_language_1_degree as language_1_degree,
  tbl_subject.demographic_language_2 AS language_2,
  tbl_subject.demographic_language_2_degree as language_2_degree,
  tbl_recruitment.referral_source_combo,
  tbl_subject_contacts.contact_type,
  (SELECT CONCAT(last_name, ' ', first_name, ' ', middle_name)
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_name,
  (SELECT relationship_with_subject
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_relationship,

  (SELECT address_street1
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_address_street1,
  (SELECT address_street2
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_address_street2,
  (SELECT address_city
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_address_city,
  (SELECT address_state
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_address_state,
  (SELECT address_zip
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_address_zip,
  (SELECT phone_primary
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_home_phone,
  (SELECT phone_primary_mobile
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_office_phone,
  (SELECT phone_alt
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_other_phone,
  (SELECT email_primary
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Informant') AS informant_email,

  (SELECT CONCAT(last_name, ' ', first_name, ' ', middle_name)
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_name,
  (SELECT relationship_with_subject
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_relationship,

  (SELECT address_street1
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_address_street1,
  (SELECT address_street2
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_address_street2,
  (SELECT address_city
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_address_city,
  (SELECT address_state
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_address_state,
  (SELECT address_zip
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_address_zip,
  (SELECT phone_primary
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_home_phone,
  (SELECT phone_primary_mobile
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_office_phone,
  (SELECT phone_alt
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_other_phone,
  (SELECT email_primary
   FROM tbl_subject_contacts
   WHERE tbl_subject.id = tbl_subject_contacts.subject_id
     AND tbl_subject_contacts.contact_type = 'Next of Kin') AS next_of_kin_email,

  tbl_subject.ftd_forms AS ftd_module_needed,
  qry_old_pending_protocols.tracid
FROM
  tbl_subject
  LEFT JOIN tbl_visits ON tbl_subject.id = tbl_visits.id
  LEFT JOIN tbl_subject_contacts ON tbl_subject.id = tbl_subject_contacts.id
  LEFT JOIN qry_old_pending_protocols ON tbl_subject.adrc_long_id = qry_old_pending_protocols.adrc_long_id
  LEFT JOIN qry_subject_lab_lp ON  tbl_subject.adrc_long_id = qry_subject_lab_lp.adrc_long_id
  LEFT JOIN tbl_recruitment ON tbl_subject.id = tbl_recruitment.subject_id

WHERE tbl_subject.id = $1
ORDER BY tbl_subject.id;
`

type adrccontactClient struct {
	DBClient domain.DBAccessor
}

func NewAdrccontactClient(msc domain.DBAccessor) domain.AdrccontactAccessor {
	return adrccontactClient{
		DBClient: msc,
	}
}

func (a adrccontactClient) ReadByID(id int64) (domain.Adrccontact, error) {
	logger.DBLogger.Info("Start", "service", "adrccontactClient", "function", "adrccontactClient.ReadByID")

	adrccontact := domain.Adrccontact{}

	err := a.DBClient.DB().Get(&adrccontact, adrccontactQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on adrccontactClient.DBClient.DB().Get()", slog.Group(
			"params",
			"adrccontact", &adrccontact,
			"adrccontactQueryByID", adrccontactQueryByID,
			"id", id), "error", err.Error(), "service", "adrccontact", "function", "adrccontact.ReadByID")
	}

	logger.DBLogger.Info("Done", "service", "adrccontactClient", "function", "adrccontactClient.ReadByID")
	return adrccontact, err
}
