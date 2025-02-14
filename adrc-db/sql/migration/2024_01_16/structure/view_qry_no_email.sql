CREATE OR REPLACE VIEW adrc.qry_no_email AS
SELECT a.id
FROM adrc.tbl_subject AS a
LEFT JOIN adrc.qry_emailing_list_no_lang AS b
    ON a.id = b.subject_id
WHERE
    b.email_primary IS NULL;
