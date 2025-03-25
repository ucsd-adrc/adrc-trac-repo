-- do not add subject_referred_rec_id, subject id protocol id should be unique pair, and
-- subject_referred_rec_id may have overlaps in migration vs. adrc
-- we do subject_referred_status_date separately to avoid trigger changing value.
DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_referred')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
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
                a.protocol_rec_id AS protocol_id,
                -- vv equivalent to 11_subject_protocol_assigned_transfer/migration
                a.recruitment_referral_source AS referral_source_combo,
                -- a.status_date AS subject_referred_status_date,
                a.status AS subject_referred_status_combo,
                a.status_reason AS subject_referred_status_reason,
                a.status_comment AS subject_referred_status_comment,
                a.protocol_id AS protocol_key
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
                protocol_id = s.protocol_id,
                -- vv equivalent to 11_subject_protocol_assigned
                referral_source_combo = s.referral_source_combo,
                -- subject_referred_status_date = s.subject_referred_status_date,
                subject_referred_status_combo = s.subject_referred_status_combo,
                subject_referred_status_reason = s.subject_referred_status_reason,
                subject_referred_status_comment = s.subject_referred_status_comment,
                protocol_key = s.protocol_key
        WHEN NOT MATCHED THEN
            INSERT
                (
                    -- id,
                    create_date,
                    create_by,
                    subject_id,
                    protocol_id,
                    -- vv equivalent to 11_subject_protocol_assigned
                    referral_source_combo,
                    -- subject_referred_status_date,
                    subject_referred_status_combo,
                    subject_referred_status_reason,
                    subject_referred_status_comment,
                    protocol_key
                )
            VALUES
            (
                -- s.id,
                s.create_date,
                s.create_by,
                s.subject_id,
                s.protocol_id,
                -- vv equivalent to 11_subject_protocol_assigned
                referral_source_combo,
                -- subject_referred_status_date,
                subject_referred_status_combo,
                subject_referred_status_reason,
                subject_referred_status_comment,
                protocol_key
            );
            

        UPDATE adrc.tbl_subject_referred AS dest
        SET
            subject_referred_status_date = src.subject_referred_status_date
        FROM (
            SELECT DISTINCT ON (subject_id, protocol_id)
                b.status_date AS subject_referred_status_date,
                COALESCE(b.create_date, CURRENT_DATE) AS create_date,
                b.subject_rec_id AS subject_id,
                b.protocol_rec_id AS protocol_id
            FROM migration.tbl_subject_referred AS b
            WHERE b.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
            ORDER BY subject_id, protocol_id, create_date DESC
        ) AS src
        WHERE (dest.subject_id = src.subject_id AND dest.protocol_id = src.protocol_id);

        PERFORM SETVAL('adrc.tbl_subject_referred_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_referred));
    
    ELSE
        RAISE NOTICE 'One or more tables needed in 07_subject_referred_migration.sql missing, skipped';
    END IF;
END
$$;
