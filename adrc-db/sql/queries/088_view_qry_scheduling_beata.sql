--DROP VIEW IF EXISTS adrc.qry_scheduling_beata;
CREATE OR REPLACE VIEW adrc.qry_scheduling_beata AS

SELECT
    CASE
        WHEN b.exam_date IS NULL OR ((CURRENT_DATE - exam_date::date) > 270) THEN 'PENDING' ELSE 'SCHEDULED'
    END AS visit_status,
    CASE
        WHEN a.subject_status_description = 'Telephone Int' THEN 1 ELSE 0
    END AS telephone,
    a.subject_status_description AS stat_desc,
    a.adrc_long_id,
    a.informant,
    a.last_name,
    a.first_name,
    b.yr_in_study_nursing AS mmax_of_yr_in_study,
    b.exam_date,
    b.nurse,
    b.md,
    b.neuro_date,
    b.psychometrist,
    b.psych_date,
    b.notes,
    a.hispanic,
    a.demographic_language_1,
    a.demographic_language_2,
    a.demographic_language_testing,
    a.lst_drs,
    a.lst_drs_dat,
    a.last_dx,
    a.lst_dx_dat,
    a.demographic_procedure_agree_lumbar_puncture_signed,
    a.demographic_procedure_agree_consent_imaging_signed,

    EXTRACT(YEAR FROM (AGE(CURRENT_DATE, a.dob))) AS age,
    a.ncrad_blood,
    a.demographic_agree_to_release_address_to_driver
FROM adrc.qry_protocol_long_status AS a LEFT JOIN adrc.qry_last_sched_visit AS b
    ON a.id = b.subject_id
WHERE a.subject_status = 'ENROLLED/CONSENTED'
ORDER BY
    CASE
        WHEN a.subject_status_description = 'Telephone Int' THEN 1 ELSE 0
    END,
    CASE
        WHEN
            b.exam_date IS NULL OR (CURRENT_DATE - b.exam_date::date > 270)
            THEN 'PENDING'
        ELSE 'SCHEDULED'
    END,
    CASE
        WHEN b.exam_date IS NULL THEN date '1800-01-01' ELSE exam_date
    END;
