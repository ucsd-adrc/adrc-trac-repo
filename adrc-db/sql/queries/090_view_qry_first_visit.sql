CREATE OR REPLACE VIEW adrc.qry_first_visit AS
SELECT
    adrc.tbl_subject.id,
    adrc.tbl_subject.adrc_long_id,
    adrc.qry_tbl_visits_with_staff_names.yr_in_study,
    adrc.qry_tbl_visits_with_staff_names.exam_date,
    adrc.qry_tbl_visits_with_staff_names.nurse_first_name AS nurse,
    adrc.qry_tbl_visits_with_staff_names.neuro_date,
    adrc.qry_tbl_visits_with_staff_names.md_full_name AS md,
    adrc.qry_tbl_visits_with_staff_names.psych_date,
    adrc.qry_tbl_visits_with_staff_names.psychometrist_first_name AS psychometrist,
    adrc.tbl_visits.dx_date,
    adrc.tbl_visits.dx,
    adrc.tbl_visits.mmse_date,
    adrc.tbl_visits.mmse,
    adrc.tbl_visits.drs_date,
    adrc.tbl_visits.drs,
    adrc.tbl_subject.subject_status_old
FROM adrc.tbl_visits
INNER JOIN (
    adrc.tbl_subject INNER JOIN adrc.qry_tbl_visits_with_staff_names
        ON adrc.tbl_subject.id = qry_tbl_visits_with_staff_names.subject_id
)
    ON
        (adrc.tbl_subject.id = adrc.tbl_visits.subject_id)
        AND (adrc.tbl_visits.id = adrc.qry_tbl_visits_with_staff_names.id)
WHERE ((adrc.tbl_visits.yr_in_study) = 1)
ORDER BY adrc.tbl_subject.adrc_long_id;
