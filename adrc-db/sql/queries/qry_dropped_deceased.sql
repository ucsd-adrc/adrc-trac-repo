CREATE OR REPLACE VIEW adrc.qry_dropped_deceased AS
SELECT
    a.adrc_long_id,
    a.path_key,
    a.last_name,
    a.first_name,
    a.subject_status,
    a.death_date,
    a.drop_mo,
    a.drop_yr,
    a.in_uds,
    a.m1_done,
    a.autopsy
FROM adrc.qry_protocol_long_status AS a
WHERE
    COALESCE(a.drop_yr, 0) >= 2020
    OR (
        a.death_date IS NOT NULL
        AND EXTRACT(YEAR FROM a.death_date) >= 2020
    )
    OR (
        a.death_date IS NULL
        AND a.subject_status = 'POST-CONSENT-DIED'
        AND a.m1_done = 1
    )
    OR (
        a.drop_yr IS NULL
        AND a.subject_status = 'POST-CONSENT-DROPPED-UNKNOWN-WHY'
        AND a.m1_done = 1
    );
