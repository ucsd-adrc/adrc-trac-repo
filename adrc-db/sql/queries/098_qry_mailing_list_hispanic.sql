CREATE OR REPLACE VIEW adrc.qry_mailing_list_hispanic AS (
    SELECT
        a.contact_type,
        b.adrc_long_id,
        b.last_name,
        b.first_name,
        a.last_name AS contact_last_name,
        a.first_name AS contact_first_name,
        a.middle_name,
        a.salutation,
        a.mailing_address_street1,
        a.mailing_address_street2,
        a.mailing_address_city,
        a.mailing_address_state,
        a.mailing_address_zip,
        a.is_mailing_address_combo,
        b.subject_status,
        b.demographic_language_1,
        b.demographic_language_2,
        b.demographic_language_testing,
        b.demographic_language_caregiver,
        a.email_primary
    FROM adrc.tbl_subject_contacts AS a
    LEFT JOIN adrc.qry_protocol_long_status AS b ON a.subject_id = b.id
    WHERE
        (a.is_mailing_address_combo = 'Yes')
        AND (
            UPPER(b.demographic_language_testing) = 'SPANISH'
            OR b.demographic_language_testing IS NULL
        )
        AND b.subject_status = 'ENROLLED/CONSENTED'
    ORDER BY b.adrc_long_id
)
