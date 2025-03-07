CREATE OR REPLACE VIEW adrc.qry_emailing_list_active_no_lang AS
SELECT DISTINCT ON (b.email_primary)
    b.email_primary,
    a.id AS subject_id,
    b.contact_type,
    a.subject_status,
    a.demographic_consent_caregiver AS subject_demographic_consent_contact,
    a.demographic_consent_version_date AS subject_demographic_consent_date,
    BOOL_OR(b.include_in_email_blasts) OVER (PARTITION BY b.email_primary) AS include_in_email_blasts,
    a.hispanic,
    a.last_dx
FROM adrc.qry_protocol_long_status AS a
LEFT JOIN adrc.tbl_subject_contacts AS b
    ON a.id = b.subject_id
WHERE
    b.email_primary IS NOT NULL
    AND b.email_primary NOT IN ('unknown', 'Unknown')
    AND (
        a.demographic_consent_caregiver <> 'No'
        OR a.demographic_consent_caregiver IS NULL
    )
    AND a.subject_status = 'ENROLLED/CONSENTED'
ORDER BY
    b.email_primary,
    a.id;
