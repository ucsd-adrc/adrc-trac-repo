DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject')) THEN
        UPDATE adrc.tbl_subject AS dest
        SET
            demographic_consent_version = subject_demographic_consent_version,
            demographic_consent_version_date = subject_demographic_consent_version_date,
            demographic_procedure_agree_consent_autopsy_signed = subject_demographic_procedure_agree_consent_autopsy_signed,
            demographic_procedure_agree_consent_imaging_signed = subject_demographic_procedure_agree_consent_imaging_signed,
            demographic_procedure_agree_lumbar_puncture_signed = subject_demographic_procedure_agree_lumbar_puncture_signed,
            wants_diagnosis = subject_wants_diagnosis,
            wants_neuropsych = subject_wants_neuropsych,
            feedback_to = subject_feedback_to,
            feedback_by_email = subject_feedback_by_email,
            release_records_signed = subject_release_records_signed,
            release_records_clinician = subject_release_records_physician,
            subject_status_adrc_xfer =
            CASE
                WHEN (src.subject_status_adrc_xfer = TRUE) THEN 'Yes'
                WHEN (src.subject_status_adrc_xfer = FALSE) THEN 'No'
                ELSE NULL
            END,
            subject_status_adrc_xfer_direction =
            CASE
                WHEN (src.subject_status_adrc_xfer = TRUE) THEN 'Transferred to'
                ELSE NULL
            END,
            subject_status_adrc_xfer_name =
            CASE
                WHEN
                    (src.subject_status_adrc_xfer_name = 'San Antonio ADRC')
                    THEN 'South Texas Alzheimer''s Disease Center (San Antonio; Rio Grande Valley)'
                WHEN (src.subject_status_adrc_xfer_name = 'UCSF') THEN 'University of California, San Francisco'
                ELSE src.subject_status_adrc_xfer_name
            END,
            scheduling_notes = src."subject_demographic_in_other_UCSD_study_notes",
            visit_notes = subject_visit_notes,
            informant = "Informant",
            dual_language_testing_required = src.dual_language_testing_required,
            ftd_forms = "FTD_forms",
            dlb_forms = "DLB_forms"
        FROM migration.tbl_subject AS src
        WHERE dest.id = src.subject_rec_id;

        PERFORM SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));
    ELSE
        RAISE NOTICE 'tbl_subject in 12_subject_longitudinal_migration.sql missing, skipped';
    END IF;
END
$$;
