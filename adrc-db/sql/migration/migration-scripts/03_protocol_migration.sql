DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_protocol')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_protocol_status')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_protocol')) THEN
        MERGE INTO adrc.tbl_protocol t
        USING (
            SELECT
                protocol_rec_id AS id,
                COALESCE(create_date, CURRENT_DATE) AS create_date,
                COALESCE(create_by, '') AS create_by,
                primary_investigator_rec_id AS primary_investigator_id,
                secondary_investigator_rec_id AS secondary_investigator_id,
                b.enum AS status_combo,
                protocol_start_date AS start_date,
                protocol_end_date AS end_date,
                protocol_title AS title,
                protocol_abbreviation AS abbreviation
            FROM migration.tbl_protocol AS a
            LEFT JOIN adrc.combo_protocol_status AS b
                ON a.protocol_status = b.id
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                create_date = s.create_date,
                create_by = s.create_by,
                primary_investigator_id = s.primary_investigator_id,
                secondary_investigator_id = s.secondary_investigator_id,
                status_combo = s.status_combo,
                start_date = s.start_date,
                end_date = s.end_date,
                title = s.title,
                abbreviation = s.abbreviation
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    create_date,
                    create_by,
                    primary_investigator_id,
                    secondary_investigator_id,
                    status_combo,
                    start_date,
                    end_date,
                    title,
                    abbreviation
                )
            VALUES
            (
                s.id,
                s.create_date,
                s.create_by,
                s.primary_investigator_id,
                s.secondary_investigator_id,
                s.status_combo,
                s.start_date,
                s.end_date,
                s.title,
                s.abbreviation
            );
            
        PERFORM SETVAL('adrc.tbl_protocol_id_seq', (SELECT MAX(id) FROM adrc.tbl_protocol));
    ELSE
        RAISE NOTICE 'One or more tables needed in 03_protocol_migration.sql missing, skipped';
    END IF;
END
$$;
