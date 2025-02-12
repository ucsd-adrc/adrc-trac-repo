CREATE OR REPLACE VIEW adrc.qry_cohort_call_only AS
SELECT
    adrc.tbl_subject.id,
    adrc.tbl_subject.subject_status,
    adrc.tbl_subject.consent_registry_on_file,
    adrc.tbl_subject.status_of_registry_protocol,
    adrc.tbl_subject.hispanic,
    adrc.tbl_subject.demographic_language_1,
    adrc.tbl_subject.demographic_language_1_degree,
    adrc.tbl_subject.demographic_language_2,
    adrc.tbl_subject.demographic_language_2_degree
FROM adrc.tbl_subject
RIGHT JOIN adrc.qry_no_email
    ON adrc.tbl_subject.id = adrc.qry_no_email.subject_id
WHERE (
    adrc.tbl_subject.status_of_registry_protocol <> 'No'
    OR adrc.tbl_subject.status_of_registry_protocol IS NULL
)
AND (
    (
        adrc.tbl_subject.subject_status <> 'Active'
        AND adrc.tbl_subject.subject_status <> 'Deceased'
    )
    OR adrc.tbl_subject.subject_status IS NULL
);
