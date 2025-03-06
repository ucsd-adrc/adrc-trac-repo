CREATE OR REPLACE VIEW adrc.qry_no_email AS
SELECT
    a.id
FROM adrc.qry_protocol_long_status AS a
LEFT JOIN adrc.qry_emailing_list_no_lang AS b
    ON a.id = b.subject_id
WHERE b.email_address IS NULL;
