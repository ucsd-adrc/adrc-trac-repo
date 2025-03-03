-- TODO: CHECK if should not be inserting/updating s.id at all
-- (don't think i should, but 07_subject_referred_transfer does otherwise)
DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migrations'
    AND TABLE_NAME = 'tbl_subject_referred')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migrations'
    AND TABLE_NAME = 'tbl_subject')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_referred')) THEN
        MERGE INTO adrc.tbl_subject_referred t
        USING (
            SELECT DISTINCT ON (subject_id, protocol_id)
                a.subject_referred_rec_id AS id,
                COALESCE(a.create_date, CURRENT_DATE) AS create_date,
                COALESCE(a.create_by, '') AS create_by,
                a.subject_rec_id AS subject_id,
                a.protocol_rec_id AS protocol_id
            FROM migration.tbl_subject_referred AS a
            WHERE a.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
            ORDER BY subject_id, protocol_id, create_date DESC
        ) s
            ON (t.subject_id = s.subject_id AND t.protocol_id = s.protocol_id)
        WHEN MATCHED THEN
            UPDATE SET
                -- id = s.id,
                create_date = s.create_date,
                create_by = s.create_by,
                subject_id = s.subject_id,
                protocol_id = s.protocol_id
        WHEN NOT MATCHED THEN
            INSERT
                (
                    -- id,
                    create_date,
                    create_by,
                    subject_id,
                    protocol_id
                )
            VALUES
            (
                -- s.id,
                s.create_date,
                s.create_by,
                s.subject_id,
                s.protocol_id
            );
            
        SELECT SETVAL('adrc.tbl_subject_referred_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_referred));
    
    ELSE
        RAISE NOTICE 'One or more tables needed in 07_subject_referred_migration.sql missing, skipped';
    END IF;
END
$$;
