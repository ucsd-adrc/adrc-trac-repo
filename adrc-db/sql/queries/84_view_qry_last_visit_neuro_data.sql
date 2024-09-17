CREATE OR REPLACE VIEW adrc.qry_last_visit_neuro_data AS
SELECT
    adrc.qry_last_visit_neuro.*,
    adrc.qry_tbl_visits_with_staff_names.yr_in_study AS yr_in_study_neuro,
    adrc.qry_tbl_visits_with_staff_names.md_full_name AS md
FROM adrc.qry_last_visit_neuro
LEFT JOIN adrc.qry_tbl_visits_with_staff_names
    ON
        (adrc.qry_tbl_visits_with_staff_names.subject_id = adrc.qry_last_visit_neuro.subject_id)
        AND (adrc.qry_last_visit_neuro.neuro_date = adrc.qry_tbl_visits_with_staff_names.neuro_date);
