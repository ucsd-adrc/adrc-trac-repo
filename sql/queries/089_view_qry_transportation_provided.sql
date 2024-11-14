CREATE OR REPLACE VIEW adrc.qry_transportation_provided AS
SELECT
    adrc.tbl_visits.subject_id,
    adrc.tbl_visits.visit_transportation_provided
FROM adrc.tbl_visits
WHERE (adrc.tbl_visits.visit_transportation_provided = TRUE);
