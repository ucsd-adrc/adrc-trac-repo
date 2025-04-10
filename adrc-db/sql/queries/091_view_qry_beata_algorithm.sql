CREATE OR REPLACE VIEW adrc.qry_beata_algorithm AS
SELECT
    adrc.tbl_subject.adrc_long_id,
    adrc.tbl_subject.last_name,
    adrc.tbl_subject.first_name,
    adrc.qry_tbl_visits_with_staff_names.yr_in_study,
    adrc.qry_tbl_visits_with_staff_names.nurse_first_name,
    adrc.qry_tbl_visits_with_staff_names.exam_date AS exam,
    adrc.qry_tbl_visits_with_staff_names.md_full_name AS md,
    adrc.qry_tbl_visits_with_staff_names.neuro_date AS neuro,
    adrc.qry_tbl_visits_with_staff_names.psychometrist_first_name AS psychometrist,
    adrc.qry_tbl_visits_with_staff_names.psych_date,
    adrc.tbl_subject.subject_status_description,
    adrc.tbl_recruitment.referral_source_combo,
    adrc.tbl_recruitment.facilitating_program_combo,
    adrc.tbl_subject_screen.contact_dx AS clinical_impression,
    adrc.tbl_subject.last_dx,
    adrc.tbl_subject.id AS subject_id,
    adrc.tbl_subject.hispanic,
    adrc.tbl_recruitment.initial_contact_date,
    adrc.qry_first_visit.exam_date AS enrollment_date,
    adrc.tbl_subject.demographic_agree_to_release_address_to_driver,
    adrc.qry_transportation_provided.visit_transportation_provided,
    DATE_PART('month', adrc.qry_tbl_visits_with_staff_names.exam_date) AS expr1
FROM ((((
    adrc.tbl_subject INNER JOIN adrc.qry_tbl_visits_with_staff_names
        ON adrc.tbl_subject.id = adrc.qry_tbl_visits_with_staff_names.subject_id
)
LEFT JOIN adrc.qry_first_visit ON adrc.tbl_subject.id = qry_first_visit.id)
LEFT JOIN
    adrc.tbl_recruitment
    ON adrc.tbl_subject.id = tbl_recruitment.subject_id
)
LEFT JOIN
    adrc.tbl_subject_screen
    ON adrc.tbl_subject.id = tbl_subject_screen.subject_id
)
LEFT JOIN
    adrc.qry_transportation_provided
    ON adrc.qry_transportation_provided.subject_id = tbl_subject.id
WHERE
    ((DATE_PART('year', adrc.qry_tbl_visits_with_staff_names.exam_date)) IN (2024, 2025));
