--gah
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
            SELECT DISTINCT ON (subject_rec_id)
                subject_rec_id AS id,
                COALESCE(create_date, CURRENT_TIMESTAMP) AS create_date,
                COALESCE(create_by, '') AS create_by,
                subject_fname AS first_name,
                COALESCE(subject_mname, '') AS middle_name,
                subject_lname AS last_name,
                regtryid AS adrc_long_id
            FROM migration.tbl_subject
            ORDER BY subject_rec_id
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                create_date = s.create_date,
                create_by = s.create_by,
                first_name = s.first_name,
                middle_name = s.middle_name,
                last_name = s.last_name,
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
            
        SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));

        CREATE SEQUENCE adrc.seq_non_hispanic_adrc_long_id;
        SELECT SETVAL('adrc.seq_non_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 3000 AND 3999));

        CREATE SEQUENCE adrc.seq_hispanic_adrc_long_id;
        SELECT SETVAL('adrc.seq_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 8000 AND 8999));

        CREATE SEQUENCE adrc.seq_young_onset_adrc_long_id;
        SELECT SETVAL('adrc.seq_young_onset_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 19000 AND 19999));
    ELSE
        RAISE NOTICE 'tbl_subject in 01_subject_migration.sql missing, skipped';
    END IF;
END
$$;
