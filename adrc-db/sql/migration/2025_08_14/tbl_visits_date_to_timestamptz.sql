-- Note: The following queries and dependent queries will need to be saved and dropped before applying this patch
--       They will have to be recovered after the patch is applied.
-- BEGIN;

-- DROP VIEW adrc.qry_tbl_visits_with_staff_names CASCADE;
-- DROP VIEW adrc.qry_last_visit_neuro CASCADE;
-- DROP VIEW adrc.adrc.qry_neuro_not_entered_at_sdsc CASCADE;

-- COMMIT;

ALTER TABLE adrc.tbl_visits
ALTER COLUMN neuro_date TYPE timestamptz USING neuro_date AT TIME ZONE 'UTC',
ALTER COLUMN visit_date TYPE timestamptz USING visit_date AT TIME ZONE 'UTC',
ALTER COLUMN contact_memory_prob_onset_yr TYPE timestamptz USING contact_memory_prob_onset_yr AT TIME ZONE 'UTC';
