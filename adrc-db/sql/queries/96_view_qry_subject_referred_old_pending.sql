CREATE OR REPLACE VIEW adrc.qry_old_pending_protocols AS
WITH qry_old_pending_protocols_sub AS (
    SELECT
        a.subject_id AS tracid,
        c.title AS protocol,
        COALESCE(a.protocol_id, 0) AS protocol_id,
        a.subject_referred_status_date AS status_date,
        COALESCE(a.subject_referred_status_combo, '') AS status,
        COALESCE(a.subject_referred_status_reason, '') AS status_reason,
        COALESCE(a.subject_referred_status_comment, '') AS status_comment,
        EXTRACT(YEAR FROM AGE(CURRENT_DATE, a.subject_referred_status_date)) * 12
        + EXTRACT(MONTH FROM AGE(CURRENT_DATE, a.subject_referred_status_date)) AS data_age_month,
        b.adrc_long_id
    FROM adrc.tbl_subject_referred AS a
    LEFT JOIN adrc.tbl_subject AS b ON a.subject_id = b.id
    LEFT JOIN adrc.tbl_protocol AS c ON a.protocol_id = c.id
)

SELECT
    tracid,
    protocol,
    protocol_id,
    status_date,
    status,
    status_reason,
    status_comment,
    data_age_month,
    adrc_long_id
FROM qry_old_pending_protocols_sub
WHERE (status = 'PENDING' AND data_age_month >= 6)
ORDER BY protocol_id, tracid
