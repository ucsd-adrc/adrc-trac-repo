CREATE OR REPLACE VIEW adrc.qry_cohort_long AS
SELECT
    a.id,
    a.subject_status,
    a.hispanic,
    a.demographic_language_1,
    a.demographic_language_1_degree,
    a.demographic_language_2,
    a.demographic_language_2_degree,
    a.adrc_long_id
FROM adrc.qry_protocol_long_status AS a
WHERE a.subject_status = 'ENROLLED/CONSENTED';
