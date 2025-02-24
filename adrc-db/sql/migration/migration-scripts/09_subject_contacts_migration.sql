DO
$$
DECLARE
    items record;
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_contacts')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_contacts')) THEN
        SELECT * INTO temp_multiples 
        FROM (
            SELECT * FROM (
                SELECT COUNT(*), subject_id, contact_type
                FROM (
                    SELECT
                        subject_rec_id AS subject_id,
                        subject_contact_address1_type AS contact_type
                    FROM migration.tbl_subject_contacts AS src
                    WHERE src.subject_rec_id IN (
                        SELECT id
                        FROM adrc.tbl_subject
                    )
                )
            GROUP BY subject_id, contact_type
            )
            WHERE count > 1
        ) AS X;
        
        IF (SELECT COUNT(*) FROM temp_multiples) > 0 THEN
            RAISE NOTICE 'migration.tbl_subject_contacts has multiple entries with the same subject_id and contact_type.\n
            Entries will be inserted, but only the first entry created will be displayed.\n
            (subject_id, contact_type) pairs with multiple matches:';
            FOR items IN SELECT * FROM temp_multiples LOOP
                RAISE NOTICE 'subject_id: %, contact_type: %, number of matching entries: %\n', quote_ident(items.subject_id), quote_ident(items.contact_type), quote_ident(items.count);
            END LOOP;
        END IF;

        DROP TABLE temp_multiples;

        WITH checkedS AS (
            SELECT
                subject_rec_id AS subject_id,
                subject_contact_address1_type AS contact_type,
                -- create_date DATE DEFAULT CURRENT_DATE,
                -- create_by VARCHAR(255) DEFAULT current_user::CHARACTER VARYING,
            FROM migration.tbl_subject_contacts AS src
            WHERE src.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
        )
        MERGE INTO adrc.tbl_subject_contacts t
        USING checkedS s
            ON (t.subject_id = s.subject_id AND t.contact_type = s.contact_type)
        WHEN MATCHED AND (SELECT COUNT(*) FROM checkedS WHERE checkedS.subject_id = s.subject_id AND checked.contact_type = s.contact_type) = 1 THEN
            UPDATE SET
                -- create_date = s.create_date,
                -- create_by = s.create_by,
                subject_id = s.subject_id,
                contact_type = s.contact_type
        WHEN MATCHED AND (SELECT COUNT(*) FROM checkedS WHERE checkedS.subject_id = s.subject_id AND checked.contact_type = s.contact_type) > 1 THEN
            INSERT
                (
                    -- create_date,
                    -- create_by,
                    subject_id,
                    contact_type
                )
            VALUES
            (
                -- s.id,
                -- s.create_date,
                -- s.create_by,
                s.subject_id,
                s.contact_type
            );
        WHEN NOT MATCHED THEN
            INSERT
                (
                    -- id,
                    -- create_date,
                    -- create_by,
                    subject_id,
                    contact_type
                )
            VALUES
            (
                -- s.id,
                -- s.create_date,
                -- s.create_by,
                s.subject_id,
                s.contact_type
            );

        SELECT SETVAL('adrc.tbl_subject_contacts_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts));
    ELSE
        RAISE NOTICE 'tbl_subject_contacts in 09_subject_contacts_migration.sql missing, skipped';
    END IF;
END
$$;

-- DO
-- $$
-- BEGIN
--     IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
--     WHERE TABLE_SCHEMA = 'migration'
--     AND TABLE_NAME = 'tbl_subject_contacts')
--     AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
--     WHERE TABLE_SCHEMA = 'adrc'
--     AND TABLE_NAME = 'tbl_subject_contacts')) THEN
--         INSERT INTO adrc.tbl_subject_contacts
--         (
--             subject_id
--         )
--         SELECT
--             subject_rec_id AS subject_id
--         FROM migration.tbl_subject_contacts AS src
--         WHERE src.subject_rec_id IN (
--             SELECT id
--             FROM adrc.tbl_subject
--         );

--         SELECT SETVAL('adrc.tbl_subject_contacts_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts));
--     ELSE
--         RAISE NOTICE 'tbl_subject_contacts in 09_subject_contacts_migration.sql missing, skipped';
--     END IF;
-- END
-- $$;
