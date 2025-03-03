DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migrations'
    AND TABLE_NAME = 'tbl_visits')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_visits')) THEN
        MERGE INTO adrc.tbl_visits t
        USING (
            SELECT
                visit_rec_id AS id,
                COALESCE(create_date, CURRENT_DATE) AS create_date,
                COALESCE(create_by, '') AS create_by,
                subject_rec_id AS subject_id
            FROM migration.tbl_visits
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                create_date = s.create_date,
                create_by = s.create_by,
                subject_id = s.subject_id
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    create_date,
                    create_by,
                    subject_id
                )
            VALUES
            (
                s.id,
                s.create_date,
                s.create_by,
                s.subject_id
            );
            
    SELECT SETVAL('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));
    ELSE
        RAISE NOTICE 'tbl_visits in 08_visit_migration.sql missing, skipped';
    END IF;
END
$$;
