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
  CURRENT_DATE AS create_date,
  CONCAT(tbl_subject.last_name, ' ', tbl_subject.first_name, ' ', tbl_subject.middle_name) AS subject_name,
  qry_last_visit_nursing_data.yr_in_study_nursing AS visit_number,
  qry_last_visit_nursing_data.exam_date AS appointment_date,
  qry_last_visit_neuro_data.neuro_date AS neuro_date,
  tbl_recruitment.facilitating_program_combo,

  contacts_subject.address_street1 AS address_street_1,
  contacts_subject.address_street2 AS address_street_2,
  contacts_subject.address_city AS address_city,
  contacts_subject.address_state AS address_state,
  contacts_subject.address_zip AS address_zip,
  contacts_subject.phone_primary AS home_phone,
  contacts_subject.phone_primary_mobile AS office_phone,
  contacts_subject.phone_alt AS other_phone,
  contacts_subject.email_primary AS email,
  contacts_subject.agree_contact_for_scheduling_combo AS subject_agree_contact,

  tbl_subject.ftd_forms AS ftd_module_needed,
  tbl_subject.demographic_language_testing AS language_testing,
  tbl_subject.dual_language_testing_required AS dual_language_testing_required,
  tbl_subject.subject_status_description AS visit_type,
  tbl_subject.demographic_language_1 AS language_1,	
  tbl_subject.demographic_language_1_degree AS language_1_degree,
  tbl_subject.demographic_language_2 AS language_2,
  tbl_subject.demographic_language_2_degree AS language_2_degree,
  tbl_recruitment.referral_source_combo,

  CONCAT(contacts_informant.last_name, ' ', contacts_informant.first_name, ' ', contacts_informant.middle_name) AS informant_name,
  contacts_informant.relationship_with_subject AS informant_relationship,
  contacts_informant.address_street1 AS informant_address_street1,
  contacts_informant.address_street2 AS informant_address_street2,
  contacts_informant.address_city AS informant_address_city,
  contacts_informant.address_state AS informant_address_state,
  contacts_informant.address_zip AS informant_address_zip,
  contacts_informant.phone_primary AS informant_home_phone,
  contacts_informant.phone_primary_mobile AS informant_office_phone,
  contacts_informant.phone_alt AS informant_other_phone,
  contacts_informant.email_primary AS informant_email,
  contacts_informant.agree_contact_for_scheduling_combo AS informant_agree_contact,

  CONCAT(contacts_nok.last_name, ' ', contacts_nok.first_name, ' ', contacts_nok.middle_name) AS next_of_kin_name,
  contacts_nok.relationship_with_subject AS next_of_kin_relationship,
  contacts_nok.address_street1 AS next_of_kin_address_street1,
  contacts_nok.address_street2 AS next_of_kin_address_street2,
  contacts_nok.address_city AS next_of_kin_address_city,
  contacts_nok.address_state AS next_of_kin_address_state,
  contacts_nok.address_zip AS next_of_kin_address_zip,
  contacts_nok.phone_primary AS next_of_kin_home_phone,
  contacts_nok.phone_primary_mobile AS next_of_kin_office_phone,
  contacts_nok.phone_alt AS next_of_kin_other_phone,
  contacts_nok.email_primary AS next_of_kin_email,
  contacts_nok.agree_contact_for_scheduling_combo AS next_of_kin_agree_contact
FROM
  tbl_subject
  LEFT JOIN qry_last_visit_nursing_data ON tbl_subject.id = qry_last_visit_nursing_data.subject_id
  LEFT JOIN qry_last_visit_neuro_data ON tbl_subject.id = qry_last_visit_neuro_data.subject_id
  LEFT JOIN tbl_subject_contacts contacts_subject ON (tbl_subject.id = contacts_subject.subject_id AND contacts_subject.contact_type = 'Subject')
  LEFT JOIN tbl_subject_contacts contacts_informant ON (tbl_subject.id = contacts_informant.subject_id AND contacts_informant.contact_type = 'Informant')
  LEFT JOIN tbl_subject_contacts contacts_nok ON (tbl_subject.id = contacts_nok.subject_id AND contacts_nok.contact_type = 'Next of Kin')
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
