DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject')) THEN
        MERGE INTO adrc.tbl_subject t
        USING (
            SELECT
                subject_rec_id AS id,
                COALESCE(create_date, CURRENT_TIMESTAMP) AS create_date,
                COALESCE(create_by, '') AS create_by,
                subject_fname AS first_name,
                COALESCE(subject_mname, '') AS middle_name,
                subject_lname AS last_name,
                "Regtryid" AS adrc_long_id,
                subject_demographic_dob AS dob,
            FROM migration.tbl_subject
            ORDER BY id, create_date DESC
        ) s
            ON (
                t.id = s.id
            ) OR (
                t.first_name = s.first_name
                AND t.last_name = s.last_name
                AND t.middle_name = s.middle_name
                AND t.dob = s.dob
            )
        WHEN MATCHED THEN
            UPDATE SET
                create_date = s.create_date,
                create_by = s.create_by,
                first_name = COALESCE(s.first_name, t.first_name),
                middle_name = s.middle_name,
                last_name = COALESCE(s.last_name, t.last_name),
                adrc_long_id = s.adrc_long_id
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    create_date,
                    create_by,
                    first_name,
                    middle_name,
                    last_name,
                    adrc_long_id
                )
            VALUES
            (
                s.id,
                s.create_date,
                s.create_by,
                s.first_name,
                s.middle_name,
                s.last_name,
                s.adrc_long_id
            );
            
        PERFORM SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));
        
        IF NOT EXISTS (SELECT to_regclass('adrc.seq_non_hispanic_adrc_long_id')) THEN
            CREATE SEQUENCE adrc.seq_non_hispanic_adrc_long_id;
        END IF;

        PERFORM SETVAL('adrc.seq_non_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 3000 AND 3999));

        IF NOT EXISTS (SELECT to_regclass('adrc.seq_hispanic_adrc_long_id')) THEN
            CREATE SEQUENCE adrc.seq_hispanic_adrc_long_id;
        END IF;

        PERFORM SETVAL('adrc.seq_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 8000 AND 8999));

        IF NOT EXISTS (SELECT to_regclass('adrc.seq_young_onset_adrc_long_id')) THEN
            CREATE SEQUENCE adrc.seq_young_onset_adrc_long_id;
        END IF;
        
        PERFORM SETVAL('adrc.seq_young_onset_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 19000 AND 19999));
    ELSE
        RAISE NOTICE 'tbl_subject in 01_subject_migration.sql missing, skipped';
    END IF;
END
$$;
