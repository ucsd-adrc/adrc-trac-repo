CREATE OR REPLACE VIEW adrc.qry_nursing_label AS
SELECT
    count_id,
    subject_id,
    adrc_long_id,
    initials,
    nurse_initials,
    nurse_id,
    yr_in_study,
    exam_date
FROM adrc.qry_tbl_visits_with_staff_names
CROSS JOIN generate_series(1, 20) AS tbl_count (count_id);
