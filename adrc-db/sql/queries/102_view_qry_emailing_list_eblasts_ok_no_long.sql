CREATE OR REPLACE VIEW adrc.qry_emailing_list_eblasts_ok_no_long AS (
    WITH qry_emailing_list_no_lang AS (
        SELECT
            MIN(b.email_primary) AS email_primary,
            MIN(a.id) AS subject_id,
            MIN(b.contact_type) AS contact_type,
            MIN(a.subject_status_old) AS subject_status_old,
            MIN(a.demographic_consent_caregiver) AS subject_demographic_consent_contact,
            MIN(a.demographic_consent_version_date) AS subject_demographic_consent_date,
            BOOL_OR(b.include_in_email_blasts) AS include_in_email_blasts,
            MIN(a.hispanic) AS hispanic,
            MIN(a.last_dx) AS last_dx
        FROM adrc.tbl_subject AS a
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
            AND NOT (a.subject_status_old IS NULL OR a.subject_status_old = 'Deceased')
            AND b.contact_type <> 'Subject'
        GROUP BY b.email_primary
    )

    SELECT
        b.*,
        a.demographic_language_1,
        a.demographic_language_1_degree,
        a.demographic_language_2,
        a.demographic_language_2_degree
    FROM adrc.tbl_subject AS a
    RIGHT JOIN qry_emailing_list_no_lang AS b
        ON a.id = b.subject_id
    WHERE
        (include_in_email_blasts = TRUE OR include_in_email_blasts IS NULL)
        AND (b.subject_status_old IS NULL OR (b.subject_status_old <> 'Active' AND b.subject_status_old <> 'Deceased'))
)
