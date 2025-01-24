DROP VIEW IF EXISTS adrc.qry_scheduling_beata;

CREATE OR REPLACE VIEW adrc.qry_scheduling_beata AS
SELECT
    CASE
        WHEN qlsv.exam_date IS NULL OR ((CURRENT_DATE - qlsv.exam_date::date) > 270)
             THEN 'PENDING'
             ELSE 'SCHEDULED'
    END AS visit_status,

    CASE
        WHEN qe.subject_status_description = 'Telephone Int' THEN 1
        ELSE 0
    END AS telephone,

    qe.subject_status_description AS stat_desc,
    qe.adrc_long_id,
    qe.informant,
    qe.last_name,
    qe.first_name,
    qlsv.yr_in_study_nursing AS mmax_of_yr_in_study,
    qlsv.exam_date,
    qlsv.nurse,
    qlsv.md,
    qlsv.neuro_date,
    qlsv.psychometrist,
    qlsv.psych_date,
    qlsv.notes,
    qe.hispanic,
    qe.demographic_language_1,
    qe.demographic_language_2,
    qe.demographic_language_testing,
    qe.lst_drs,
    qe.lst_drs_dat,
    qe.last_dx,
    qe.lst_dx_dat,
    qe.demographic_procedure_agree_lumbar_puncture_signed,
    qe.demographic_procedure_agree_consent_imaging_signed,
    EXTRACT(YEAR FROM AGE(CURRENT_DATE, qe.dob)) AS age,
    qe.ncrad_blood,
    qe.demographic_agree_to_release_address_to_driver
FROM qry_protocol_long_enrolled qe
LEFT JOIN adrc.qry_last_sched_visit qlsv
    ON qe.id = qlsv.subject_id
ORDER BY
    CASE WHEN qe.subject_status_description = 'Telephone Int' THEN 1 ELSE 0 END,
    CASE 
        WHEN qlsv.exam_date IS NULL OR (CURRENT_DATE - qlsv.exam_date::date > 270)
            THEN 'PENDING'
        ELSE 'SCHEDULED'
    END,
    CASE
        WHEN qlsv.exam_date IS NULL THEN DATE '1800-01-01' 
        ELSE qlsv.exam_date 
    END;
