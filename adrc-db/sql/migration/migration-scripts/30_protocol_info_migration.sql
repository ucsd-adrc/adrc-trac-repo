DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_protocol')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_protocol')) THEN
        UPDATE adrc.tbl_protocol AS dest
        SET
            description = src.protocol_description,
            funding_source_combo = src.funding_source,
            funding_start_date = src.funding_period_begin,
            funding_end_date = src.funding_period_end,
            grant_key = src.grant_number,
            ucsd_irb_key = src."protocol_ucsd_IRB_Number",
            ucsd_irb_initial_approval_date = src."protocol_ucsd_IRB_submit_date",
            ucsd_irb_current_approval_date = src."protocol_ucsd_IRB_approval_date",
            ucsd_irb_expire_date = src."protocol_ucsd_IRB_expire_date",
            enrollment_start_date = src.enrollment_period_start_date,
            enrollment_end_date = src.enrollment_period_end_date,
            assigned_subjects_count = src.protocol_number_of_subjects,
            adrc_enroll_is_necessary = src.adrc_enroll_necessary_yes,
            subject_dx_normal = src.dx_normal,
            subject_dx_mci = src.dx_mci,
            subject_dx_ad = src.dx_ad,
            subject_dx_dlb = src.dx_dlb,
            subject_dx_pdd = src.dx_pdd,
            subject_dx_ftd = src.dx_ftd,
            subject_dx_pdmci = src.dx_pdmci,
            subject_dx_psp = src.dx_psp,
            subject_dx_cbd = src.dx_cbd,
            subject_age_min = src.age_min,
            subject_age_max = src.age_max,
            subject_moca_min = src.moca_min,
            subject_moca_max = src.moca_max,
            subject_mmse_min = src.mmse_min,
            subject_mmse_max = src.mmse_max,

            -- transcribe BOOL switches for language into a combo value instead (bilingualcy taking precidence during conflicts)
            combo_subject_language = CASE
                WHEN src.english_and_spanish OR (src.spanish_only AND src.english_only) THEN 'Bilingual (English + Spanish)'
                WHEN src.spanish_only THEN 'Spanish Only'
                WHEN src.english_only THEN 'English Only'
            END,

            scanner_type_combo = src."scannerType",
            scanner_location = src."scannerLocation",
            require_blood_work = src.require_blood,
            require_mri = src.protocol_requires_mri,
            require_neuropsych_testing = src.require_neuropsych,
            require_lumbar_puncture = src.protocol_requires_lp,
            require_other = src.require_other,
            require_other_note = src.require_other_note
        FROM migration.tbl_protocol AS src
        WHERE dest.id = protocol_rec_id;

        PERFORM SETVAL('adrc.tbl_protocol_id_seq', (SELECT MAX(id) FROM adrc.tbl_protocol));

    ELSE
        RAISE NOTICE 'tbl_protocol in 30_protocol_info_migration.sql missing, skipped';
    END IF;
END
$$;
