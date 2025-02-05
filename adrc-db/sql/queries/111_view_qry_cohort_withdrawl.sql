CREATE OR REPLACE VIEW adrc.qry_cohort_withdrawl AS (
    WITH registry_protocol_participants AS (
        SELECT * FROM adrc.tbl_subject_referred
        WHERE protocol_id = 346
    )
    
    SELECT
        a.id,
        a.adrc_long_id,
        b.subject_referred_status_combo,
        a.hispanic,
        a.demographic_language_1,
        a.demographic_language_1_degree,
        a.demographic_language_2,
        a.demographic_language_2_degree
    FROM
        adrc.tbl_subject AS a LEFT JOIN
        registry_protocol_participants AS b ON a.id = b.subject_id
    WHERE
        b.subject_referred_status_combo <> 'ENROLLED/CONSENTED' OR
        b.subject_referred_status_combo IS NULL
);
