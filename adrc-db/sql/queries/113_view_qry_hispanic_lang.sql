CREATE OR REPLACE VIEW adrc.qry_hispanic_lang AS (
    SELECT
        a.adrc_long_id,
        a.last_name,
        a.first_name,
        a.demographic_language_1,
        a.demographic_language_testing,
        a.demographic_language_caregiver,
        a.hispanic,
        extract(YEAR FROM age(current_date, a.dob)) AS age,
        a.last_dx
    FROM adrc.qry_protocol_long_status a
    WHERE
        a.subject_status = 'ENROLLED/CONSENTED'
        AND ((a.adrc_long_id >= 6000 AND a.adrc_long_id < 9000) OR a.hispanic = 'Yes')
        AND extract(YEAR FROM age(current_date, a.dob)) >= 65
    ORDER BY a.demographic_language_caregiver, a.demographic_language_1
);
