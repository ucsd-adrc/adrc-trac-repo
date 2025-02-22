CREATE OR REPLACE VIEW adrc.qry_emailing_list_no_lang AS
SELECT DISTINCT ON (b.email_primary)
    b.email_primary AS email_primary,
    a.id AS subject_id,
    b.contact_type AS contact_type,
    a.subject_status AS subject_status,
    a.demographic_consent_caregiver AS subject_demographic_consent_contact,
    a.demographic_consent_version_date AS subject_demographic_consent_date,
    b.include_in_email_blasts AS include_in_email_blasts,
    a.hispanic AS hispanic,
    a.last_dx AS last_dx
FROM adrc.qry_protocol_reg_status AS a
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
    AND NOT (
        a.subject_status IS NOT NULL 
        AND a.subject_status = 'POST-CONSENT-DIED'
        AND b.contact_type = 'Subject'
    )
;
