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
            demographic_consent_version = src.subject_demographic_consent_version,
            demographic_consent_version_date = src.subject_demographic_consent_version_date,
            demographic_procedure_agree_consent_autopsy_signed = src.subject_demographic_procedure_agree_consent_autopsy_signed,
            demographic_procedure_agree_consent_imaging_signed = src.subject_demographic_procedure_agree_consent_imaging_signed,
            demographic_procedure_agree_lumbar_puncture_signed = src.subject_demographic_procedure_agree_lumbar_puncture_signed,
            wants_diagnosis = src.subject_wants_diagnosis,
            wants_neuropsych = src.subject_wants_neuropsych,
            feedback_to = src.subject_feedback_to,
            feedback_by_email = src.subject_feedback_by_email,
            release_records_signed = src.subject_release_records_signed,
            release_records_clinician = src.subject_release_records_physician,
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
            visit_notes = src.subject_visit_notes,
            informant = src."Informant",
            dual_language_testing_required = src.dual_language_testing_required,
            ftd_forms = src."FTD_forms",
            dlb_forms = src."DLB_forms"
        FROM migration.tbl_subject AS src
        WHERE dest.id = src.subject_rec_id;

        PERFORM SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));
    ELSE
        RAISE NOTICE 'tbl_subject in 12_subject_longitudinal_migration.sql missing, skipped';
    END IF;
END
$$;
