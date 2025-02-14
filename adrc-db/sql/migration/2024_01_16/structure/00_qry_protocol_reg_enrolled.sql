CREATE OR REPLACE VIEW adrc.qry_protocol_reg_enrolled AS
SELECT *
FROM adrc.tbl_subject
WHERE id IN (
    SELECT subject_id
    FROM adrc.tbl_subject_referred
    WHERE
        protocol_id = 346
        AND subject_referred_status_combo = 'ENROLLED/CONSENTED'
);
