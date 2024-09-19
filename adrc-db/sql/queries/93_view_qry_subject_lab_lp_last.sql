CREATE OR REPLACE VIEW adrc.qry_subject_lab_lp_last AS
SELECT DISTINCT ON (subject_id)
    subject_id,
    LAST_VALUE(adrc_long_id) OVER (PARTITION BY subject_id) AS adrc_long_id,
    LAST_VALUE(subject_referred_status_combo) OVER (PARTITION BY subject_id) AS lp_status,
    LAST_VALUE(subject_referred_status_date) OVER (PARTITION BY subject_id) AS lp_status_date,
    LAST_VALUE(protocol_id) OVER (PARTITION BY subject_id) AS lp_protocol_id,
    LAST_VALUE(protocol_title) OVER (PARTITION BY subject_id) AS lp_protocol_title,
    LAST_VALUE(lp_date_extracted) OVER (PARTITION BY subject_id) AS lp_date_extracted
FROM adrc.qry_subject_lab_lp
