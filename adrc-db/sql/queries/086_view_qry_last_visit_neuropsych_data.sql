CREATE OR REPLACE VIEW adrc.qry_last_visit_neuropsych_data AS
SELECT
    adrc.qry_last_visit_neuropsych.*,
    adrc.qry_tbl_visits_with_staff_names.yr_in_study AS yr_in_study_neuropysch,
    adrc.qry_tbl_visits_with_staff_names.psychometrist_first_name AS psychometrist
FROM adrc.qry_last_visit_neuropsych LEFT JOIN adrc.qry_tbl_visits_with_staff_names
    ON
        (adrc.qry_tbl_visits_with_staff_names.subject_id = adrc.qry_last_visit_neuropsych.subject_id)
        AND (adrc.qry_last_visit_neuropsych.psych_date = adrc.qry_tbl_visits_with_staff_names.psych_date);
