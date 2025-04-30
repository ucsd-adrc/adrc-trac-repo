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
            dob = subject_demographic_dob,
            demographic_sex_at_birth = subject_demographic_gender,
            demographic_marital_status_combo = subject_demographic_marital_status,
            demographic_handedness = subject_demographic_handedness,
            subject_occupation = subject_demographic_subject_occupation,
            veteran = subject_demographic_veteran,
            demographic_race =
            CASE
                WHEN (src.subject_demographic_race = 'Other') THEN ARRAY[CAST(src.subject_demographic_race_additional AS VARCHAR(255))]
                ELSE ARRAY[CAST(src.subject_demographic_race AS VARCHAR(255))]
            END,
            hispanic = subject_demographic_hispanic,
            demographic_country_origin = ARRAY[CAST(subject_demographic_histanic_country_origin AS VARCHAR(255))],
            education_level = subject_demographic_education_level,
            demographic_language_1 = subject_demographic_language_1,
            demographic_language_1_degree = subject_demographic_language_1_degree,
            demographic_language_2 = subject_demographic_language_2,
            demographic_language_2_degree = subject_demographic_language_2_degree,
            demographic_language_3 = subject_demographic_language_3,
            demographic_language_3_degree = subject_demographic_language_3_degree,
            demographic_language_testing = subject_demographic_language_testing,
            demographic_language_caregiver = subject_demographic_language_caregiver,
            subject_contact_type = subject_demographic_language_info_from
        FROM migration.tbl_subject AS src
        WHERE dest.id = src.subject_rec_id;

        PERFORM SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));
    ELSE
        RAISE NOTICE 'tbl_subject in 16_subject_demographics_migration.sql missing, skipped';
    END IF;
END
$$;
