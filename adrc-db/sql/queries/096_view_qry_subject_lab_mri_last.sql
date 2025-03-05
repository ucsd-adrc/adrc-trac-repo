CREATE OR REPLACE VIEW adrc.qry_subject_lab_mri_last AS
SELECT DISTINCT ON (subject_id)
    subject_id,
    LAST_VALUE(adrc_long_id) OVER (PARTITION BY subject_id) AS adrc_long_id,
    LAST_VALUE(subject_referred_status_combo) OVER (PARTITION BY subject_id) AS mri_status,
    LAST_VALUE(subject_referred_status_date) OVER (PARTITION BY subject_id) AS mri_status_date,
    LAST_VALUE(protocol_id) OVER (PARTITION BY subject_id) AS mri_protocol_id,
    LAST_VALUE(protocol_title) OVER (PARTITION BY subject_id) AS mri_protocol_title,
    LAST_VALUE(scanned_date) OVER (PARTITION BY subject_id) AS scanned_date
FROM adrc.qry_subject_lab_mri
