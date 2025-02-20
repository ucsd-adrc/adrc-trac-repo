--DROP VIEW IF EXISTS adrc.qry_scheduling_beata;
CREATE OR REPLACE VIEW adrc.qry_scheduling_beata AS

SELECT
    CASE
        WHEN adrc.qry_last_sched_visit.exam_date IS NULL OR ((CURRENT_DATE - exam_date::date) > 270) THEN 'PENDING' ELSE 'SCHEDULED'
    END AS visit_status,
    CASE
        WHEN adrc.tbl_subject.subject_status_description = 'Telephone Int' THEN 1 ELSE 0
    END AS telephone,
    adrc.tbl_subject.subject_status_description AS stat_desc,
    adrc.tbl_subject.adrc_long_id,
    adrc.tbl_subject.informant,
    adrc.tbl_subject.last_name,
    adrc.tbl_subject.first_name,
    adrc.qry_last_sched_visit.yr_in_study_nursing AS mmax_of_yr_in_study,
    adrc.qry_last_sched_visit.exam_date,
    adrc.qry_last_sched_visit.nurse,
    adrc.qry_last_sched_visit.md,
    adrc.qry_last_sched_visit.neuro_date,
    adrc.qry_last_sched_visit.psychometrist,
    adrc.qry_last_sched_visit.psych_date,
    adrc.qry_last_sched_visit.notes,
    adrc.tbl_subject.hispanic,
    adrc.tbl_subject.demographic_language_1,
    adrc.tbl_subject.demographic_language_2,
    adrc.tbl_subject.demographic_language_testing,
    adrc.tbl_subject.lst_drs,
    adrc.tbl_subject.lst_drs_dat,
    adrc.tbl_subject.last_dx,
    adrc.tbl_subject.lst_dx_dat,
    adrc.tbl_subject.demographic_procedure_agree_lumbar_puncture_signed,
    adrc.tbl_subject.demographic_procedure_agree_consent_imaging_signed,

    EXTRACT(YEAR FROM (AGE(CURRENT_DATE, adrc.tbl_subject.dob))) AS age,
    adrc.tbl_subject.ncrad_blood,
    adrc.tbl_subject.demographic_agree_to_release_address_to_driver

FROM adrc.tbl_subject LEFT JOIN adrc.qry_last_sched_visit
    ON adrc.tbl_subject.id = adrc.qry_last_sched_visit.subject_id
WHERE adrc.tbl_subject.subject_status_old = 'Active'
ORDER BY
    CASE
        WHEN adrc.tbl_subject.subject_status_description = 'Telephone Int' THEN 1 ELSE 0
    END,
    CASE
        WHEN
            adrc.qry_last_sched_visit.exam_date IS NULL OR (CURRENT_DATE - adrc.qry_last_sched_visit.exam_date::date > 270)
            THEN 'PENDING'
        ELSE 'SCHEDULED'
    END,
    CASE
        WHEN adrc.qry_last_sched_visit.exam_date IS NULL THEN date '1800-01-01' ELSE exam_date
    END;
