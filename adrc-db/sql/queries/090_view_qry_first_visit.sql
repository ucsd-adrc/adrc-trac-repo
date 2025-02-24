CREATE OR REPLACE VIEW adrc.qry_first_visit AS
SELECT
    b.id,
    b.adrc_long_id,
    c.yr_in_study,
    c.exam_date,
    c.nurse_first_name AS nurse,
    c.neuro_date,
    c.md_full_name AS md,
    c.psych_date,
    c.psychometrist_first_name AS psychometrist,
    a.dx_date,
    a.dx,
    a.mmse_date,
    a.mmse,
    a.drs_date,
    a.drs,
    b.subject_status
FROM adrc.tbl_visits AS a
INNER JOIN (
    adrc.qry_protocol_long_status AS b
    INNER JOIN adrc.qry_tbl_visits_with_staff_names AS c
        ON b.id = c.subject_id
) ON (
    (b.id = a.subject_id)
    AND (a.id = c.id)
)
WHERE (a.yr_in_study) = 1
ORDER BY b.adrc_long_id;
