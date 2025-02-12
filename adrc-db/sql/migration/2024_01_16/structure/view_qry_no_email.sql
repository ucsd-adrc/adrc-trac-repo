CREATE OR REPLACE VIEW adrc.qry_no_email AS
SELECT
    adrc.tbl_subject.id
FROM adrc.tbl_subject
LEFT JOIN qry_emailing_list_no_lang
    ON adrc.tbl_subject.subject_id = qry_emailing_list_no_lang.subject_id
WHERE qry_emailing_list_no_lang.email_address IS NULL;
