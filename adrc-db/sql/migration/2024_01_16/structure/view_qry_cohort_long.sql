CREATE OR REPLACE VIEW adrc.qry_cohort_long AS
SELECT
    id,
    subject_status,
    status_of_registry_protocol,
    hispanic,
    adrc.tbl_subject.demographic_language_1,
    adrc.tbl_subject.demographic_language_1_degree,
    adrc.tbl_subject.demographic_language_2,
    adrc.tbl_subject.demographic_language_2_degree,
    regtry_id
FROM adrc.tbl_subject
WHERE subject_status = 'Active';
