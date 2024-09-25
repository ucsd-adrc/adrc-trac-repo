CREATE OR REPLACE VIEW adrc.qry_last_visit_neuropsych AS
SELECT
    subject_id,
    MAX(adrc.tbl_visits.psych_date) AS psych_date
FROM adrc.tbl_visits
WHERE
    (adrc.tbl_visits.psych_date IS NOT NULL)
    AND (adrc.tbl_visits.psych_date < NOW())
GROUP BY adrc.tbl_visits.subject_id;
