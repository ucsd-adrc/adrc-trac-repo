CREATE OR REPLACE VIEW adrc.qry_emailing_list_eblasts_ok_no_long AS (
    SELECT
        b.*,
        a.demographic_language_1,
        a.demographic_language_1_degree,
        a.demographic_language_2,
        a.demographic_language_2_degree
    FROM adrc.qry_protocol_long_status AS a
    RIGHT JOIN adrc.qry_emailing_list_no_lang AS b
        ON a.id = b.subject_id
    WHERE
        (include_in_email_blasts = TRUE OR include_in_email_blasts IS NULL)
        AND (b.subject_status IS NULL OR (b.subject_status <> 'ENROLLED/CONSENTED' AND b.subject_status <> 'POST-CONSENT-DIED'))
)
