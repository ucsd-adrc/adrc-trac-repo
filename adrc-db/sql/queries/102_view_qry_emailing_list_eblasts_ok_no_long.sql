CREATE OR REPLACE VIEW adrc.qry_emailing_list_eblasts_ok_no_long AS (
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
