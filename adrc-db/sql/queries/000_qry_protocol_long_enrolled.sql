CREATE OR REPLACE VIEW adrc.qry_protocol_long_status AS
SELECT
    a.*,
    b.subject_referred_status_combo AS subject_status
FROM adrc.tbl_subject AS a
LEFT JOIN adrc.tbl_subject_referred AS b ON a.id = b.subject_id
WHERE protocol_id = 55;

CREATE OR REPLACE VIEW adrc.qry_protocol_long_enrolled AS
SELECT *
FROM adrc.qry_protocol_long_status
WHERE subject_referred_status_combo = 'ENROLLED/CONSENTED';
