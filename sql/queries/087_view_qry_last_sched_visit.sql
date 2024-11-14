CREATE OR REPLACE VIEW adrc.qry_last_sched_visit AS
SELECT
    adrc.qry_last_sched_visit_nursing_data.*,
    yr_in_study_neuropysch,
    psychometrist,
    psych_date,
    yr_in_study_neuro,
    md, neuro_date
FROM (
    adrc.qry_last_sched_visit_nursing_data
    LEFT JOIN adrc.qry_last_visit_neuropsych_data
        ON adrc.qry_last_sched_visit_nursing_data.subject_id = adrc.qry_last_visit_neuropsych_data.subject_id
)
LEFT JOIN adrc.qry_last_visit_neuro_data
    ON adrc.qry_last_sched_visit_nursing_data.subject_id = adrc.qry_last_visit_neuro_data.subject_id;
