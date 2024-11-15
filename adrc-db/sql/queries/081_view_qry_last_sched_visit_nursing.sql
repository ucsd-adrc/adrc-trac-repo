-- DROP VIEW IF EXISTS adrc.qry_last_sched_visit_nursing;
CREATE OR REPLACE VIEW adrc.qry_last_sched_visit_nursing AS
SELECT
    adrc.tbl_visits.subject_id,
    MAX(adrc.tbl_visits.exam_date) AS exam_date
FROM adrc.tbl_visits
WHERE (adrc.tbl_visits.exam_date IS NOT NULL)
GROUP BY adrc.tbl_visits.subject_id;
