DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_recruitment')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_recruitment')) THEN
        MERGE INTO adrc.tbl_recruitment t
        USING (
            SELECT
                src.create_date,
                src.create_by,
                src.subject_rec_id AS subject_id
            FROM migration.tbl_recruitment AS src
            WHERE src.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
            ORDER BY src.subject_rec_id
        ) s
            ON t.subject_id = s.subject_id
        WHEN MATCHED THEN 
            UPDATE SET
                    create_date = s.create_date,
                    create_by = s.create_by,
                    subject_id = s.subject_id
        WHEN NOT MATCHED THEN
            INSERT
                (
                    create_date,
                    create_by,
                    subject_id
                )
            VALUES
            (
                s.create_date,
                s.create_by,
                s.subject_id
            );
            
        PERFORM SETVAL('adrc.tbl_recruitment_id_seq', (SELECT MAX(id) FROM adrc.tbl_recruitment));
    ELSE
        RAISE NOTICE 'tbl_recruitment in 06_recruitment_migration.sql missing, skipped';
    END IF;
END
$$;
