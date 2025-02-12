CREATE OR REPLACE VIEW qry_protocol_long_enrolled AS
SELECT *
FROM tbl_subject
WHERE id IN (
    SELECT subject_id
    FROM tbl_subject_referred
    WHERE
        protocol_rec_num = 55
        AND subject_referred_status_combo = 'ENROLLED/CONSENTED'
);
