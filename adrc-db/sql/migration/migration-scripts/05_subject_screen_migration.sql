DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_screen')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_screen')) THEN
        MERGE INTO adrc.tbl_subject_screen t
        USING (
            SELECT src.subject_rec_id AS subject_id
            FROM migration.tbl_subject_screen AS src
            WHERE src.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
            ORDER BY subject_screen_rec_id
        ) s
            ON t.subject_id = s.subject_id
        WHEN NOT MATCHED THEN
            INSERT
                (
                    subject_id
                )
            VALUES
            (
                s.subject_id
            );
    ELSE
        RAISE NOTICE 'tbl_subject_screen in 05_subject_screen_migration.sql missing, skipped';
    END IF;

    PERFORM SETVAL('adrc.tbl_subject_screen_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_screen));
END
$$;
