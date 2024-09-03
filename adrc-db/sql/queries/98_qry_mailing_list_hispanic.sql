CREATE OR REPLACE VIEW adrc.qry_mailing_list_hispanic AS (
  SELECT
    A.contact_type,
    B.adrc_long_id,
    B.last_name,
    B.first_name,
    A.last_name AS contact_last_name,
    A.first_name AS contact_first_name,
    A.middle_name,
    A.salutation,
    A.address_street1,
    A.address_street2,
    A.address_city,
    A.address_state,
    A.address_zip,
    A.is_mailing_address_combo,
    B.subject_status,
    B.demographic_language_1,
    B.demographic_language_2,
    B.demographic_language_testing,
    B.demographic_language_caregiver,
    A.email_primary
  FROM adrc.tbl_subject_contacts AS A
  LEFT JOIN adrc.tbl_subject AS B ON A.subject_id = B.id
  WHERE (A.is_mailing_address_combo = 'Yes')
    AND (UPPER(B.demographic_language_testing) = 'SPANISH'
        OR B.demographic_language_testing IS NULL)
    AND B.subject_status = 'Active'
  ORDER BY B.adrc_long_id
)