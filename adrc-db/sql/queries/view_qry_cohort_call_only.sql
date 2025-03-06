CREATE OR REPLACE VIEW adrc.qry_cohort_call_only AS
SELECT
    a.id,
    a.subject_status,
    a.hispanic,
    a.demographic_language_1,
    a.demographic_language_1_degree,
    a.demographic_language_2,
    a.demographic_language_2_degree
FROM adrc.qry_protocol_long_status AS a
RIGHT JOIN adrc.qry_no_email AS b
    ON a.id = b.subject_id
WHERE
    (
        a.subject_status <> 'ENROLLED/CONSENTED'
        AND a.subject_status <> 'POST-CONSENT-DIED'
    )
    OR a.subject_status IS NULL;
