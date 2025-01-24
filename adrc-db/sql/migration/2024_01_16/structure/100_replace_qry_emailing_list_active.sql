DROP VIEW IF EXISTS adrc.qry_emailing_list_active;
CREATE OR REPLACE VIEW adrc.qry_emailing_list_active AS (
    WITH qry_emailing_list_active_no_lang AS (
        SELECT
            MIN(b.email_primary) AS email_primary,
            MIN(a.id) AS subject_id,
            MIN(b.contact_type) AS contact_type,
            MIN(a.demographic_consent_caregiver)   AS subject_demographic_consent_contact,
            MIN(a.demographic_consent_version_date) AS subject_demographic_consent_date,
            BOOL_OR(b.include_in_email_blasts)      AS include_in_email_blasts,
            MIN(a.hispanic)                         AS hispanic,
            MIN(a.last_dx)                          AS last_dx
        FROM adrc.qry_protocol_long_enrolled AS a
        LEFT JOIN adrc.tbl_subject_contacts AS b
            ON a.id = b.subject_id
        WHERE
            b.email_primary IS NOT NULL
            AND b.email_primary <> 'unknown'
            AND b.email_primary <> 'Unknown'
            AND (
                a.demographic_consent_caregiver <> 'No'
                OR a.demographic_consent_caregiver IS NULL
            )
        GROUP BY b.email_primary
    )
    SELECT
        b.*,
        a.demographic_language_1,
        a.demographic_language_1_degree,
        a.demographic_language_2,
        a.demographic_language_2_degree
    FROM adrc.qry_protocol_long_enrolled AS a
    RIGHT JOIN qry_emailing_list_active_no_lang AS b
        ON a.id = b.subject_id
);
