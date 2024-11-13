CREATE OR REPLACE VIEW adrc.qry_last_visit_neuro AS
SELECT
    subject_id,
    MAX(adrc.tbl_visits.neuro_date) AS neuro_date
FROM adrc.tbl_visits
WHERE
    (adrc.tbl_visits.neuro_date IS NOT NULL)
    AND (adrc.tbl_visits.neuro_date < NOW())
GROUP BY adrc.tbl_visits.subject_id;
