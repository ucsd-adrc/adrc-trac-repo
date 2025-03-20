CREATE OR REPLACE VIEW adrc.qry_first_visit AS
SELECT
    a.id,
    a.adrc_long_id,
    c.yr_in_study,
    c.exam_date,
    c.nurse_first_name AS nurse,
    c.neuro_date,
    c.md_full_name AS md,
    c.psych_date,
    c.psychometrist_first_name AS psychometrist,
    b.dx_date,
    b.dx,
    b.mmse_date,
    b.mmse,
    b.drs_date,
    b.drs,
    a.subject_status
FROM adrc.qry_protocol_long_status AS a
INNER JOIN adrc.tbl_visits AS b
    ON a.id = b.subject_id
INNER JOIN adrc.qry_tbl_visits_with_staff_names AS c
    ON (
        (b.subject_id = a.id)
        AND (b.id = c.id)
    )
WHERE (b.yr_in_study) = 1
ORDER BY a.adrc_long_id;
