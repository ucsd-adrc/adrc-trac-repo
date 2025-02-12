CREATE OR REPLACE VIEW adrc.qry_dropped_deceased AS
SELECT
    adrc.tbl_subject.regtry_id,
    adrc.tbl_subject.path_key,
    adrc.tbl_subject.last_name,
    adrc.tbl_subject.first_name,
    adrc.tbl_subject.subject_status,
    adrc.tbl_subject.death_date,
    adrc.tbl_subject.drop_mo,
    adrc.tbl_subject.drop_yr,
    adrc.tbl_subject.in_uds,
    adrc.tbl_subject.m1_done,
    adrc.tbl_subject.autopsy
FROM adrc.tbl_subject
WHERE
    COALESCE(adrc.tbl_subject.drop_yr, 0) >= 2020
    OR (
        adrc.tbl_subject.death_date IS NOT NULL
        AND EXTRACT(YEAR FROM adrc.tbl_subject.death_date) >= 2020
    )
    OR (
        adrc.tbl_subject.death_date IS NULL
        AND adrc.tbl_subject.subject_status = 'Deceased'
        AND adrc.tbl_subject.m1_done = 1
    )
    OR (
        adrc.tbl_subject.drop_yr IS NULL
        AND adrc.tbl_subject.subject_status = 'Dropped'
        AND adrc.tbl_subject.m1_done = 1
    );
