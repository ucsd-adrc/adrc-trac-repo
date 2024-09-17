CREATE OR REPLACE VIEW adrc.qry_last_sched_visit_nursing_data AS
SELECT
    adrc.qry_last_sched_visit_nursing.*,
    adrc.qry_tbl_visits_with_staff_names.yr_in_study AS yr_in_study_nursing,
    adrc.qry_tbl_visits_with_staff_names.nurse_first_name AS nurse,
    notes,
    uds_yr
FROM adrc.qry_last_sched_visit_nursing
LEFT JOIN adrc.qry_tbl_visits_with_staff_names
    ON
        (adrc.qry_last_sched_visit_nursing.exam_date = adrc.qry_tbl_visits_with_staff_names.exam_date)
        AND (adrc.qry_tbl_visits_with_staff_names.subject_id = adrc.qry_last_sched_visit_nursing.subject_id);
