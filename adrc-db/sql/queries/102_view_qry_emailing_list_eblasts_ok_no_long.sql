CREATE OR REPLACE VIEW adrc.qry_emailing_list_eblasts_ok_no_long AS (
    WITH qry_emailing_list_no_lang AS (
    SELECT 
        MIN(B.email_primary) AS email_primary,
        MIN(A.id) AS subject_id,
        MIN(B.contact_type) AS contact_type,
        MIN(A.subject_status) AS subject_status,
        MIN(A.demographic_consent_caregiver) AS subject_demographic_consent_contact,
        MIN(A.demographic_consent_version_date) AS subject_demographic_consent_date,
        BOOL_OR(B.include_in_email_blasts) AS include_in_email_blasts,
        MIN(A.hispanic) AS hispanic,
        MIN(A.last_dx) AS last_dx
    FROM adrc.tbl_subject AS A
    LEFT JOIN adrc.tbl_subject_contacts AS B
    ON A.id = B.subject_id
    WHERE 
        B.email_primary IS NOT NULL 
        AND B.email_primary <> 'unknown'
        AND B.email_primary <> 'Unknown'
        AND (
            A.demographic_consent_caregiver <> 'No' 
            OR A.demographic_consent_caregiver IS NULL
        )
        AND NOT (A.subject_status IS NULL OR A.subject_status = 'Deceased')
        AND B.contact_type <> 'Subject'
    GROUP BY B.email_primary
    )

    SELECT 
        B.*,
        A.demographic_language_1,
        A.demographic_language_1_degree,
        A.demographic_language_2,
        A.demographic_language_2_degree
    FROM adrc.tbl_subject AS A
    RIGHT JOIN qry_emailing_list_no_lang AS B
    ON A.id = B.subject_id
    WHERE (include_in_email_blasts = True OR include_in_email_blasts IS NULL) 
    AND (B.subject_status IS NULL OR (B.subject_status <> 'Active' AND B.subject_status <> 'Deceased'));
)