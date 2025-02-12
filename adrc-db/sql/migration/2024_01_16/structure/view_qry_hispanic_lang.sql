CREATE OR REPLACE VIEW adrc.qry_hispanic_lang AS
SELECT
    regtry_id,
    last_name,
    first_name,
    demographic_language_1,
    demographic_language_testing,
    demographic_language_caregiver,
    hispanic,
    date_part('year', age(current_date, dob)) AS age,
    last_dx
FROM adrc.tbl_subject
WHERE
    subject_status = 'Active'
    AND (
        (regtry_id >= 6000 AND regtry_id < 9000)
        OR hispanic = 'Yes'
    )
    AND date_part('year', age(current_date, dob)) >= 65
ORDER BY
    demographic_language_caregiver,
    demographic_language_1;
