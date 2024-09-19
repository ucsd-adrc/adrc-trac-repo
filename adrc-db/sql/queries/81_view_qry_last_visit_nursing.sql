CREATE OR REPLACE VIEW adrc.qry_last_visit_nursing AS
SELECT subject_id, MAX(adrc.tbl_visits.exam_date) AS exam_date
FROM adrc.tbl_visits
WHERE (
        adrc.tbl_visits.exam_date IS NOT NULL
    )
    AND (
        adrc.tbl_visits.exam_date < NOW()
    )
GROUP BY
    adrc.tbl_visits.subject_id
