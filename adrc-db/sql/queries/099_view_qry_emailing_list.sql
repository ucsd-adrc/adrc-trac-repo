CREATE OR REPLACE VIEW adrc.qry_emailing_list AS (
    SELECT
        b.*,
        a.demographic_language_1,
        a.demographic_language_1_degree,
        a.demographic_language_2,
        a.demographic_language_2_degree
    FROM adrc.tbl_subject AS a
    RIGHT JOIN adrc.qry_emailing_list_no_lang AS b
        ON a.id = b.subject_id
)
