DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_contacts')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_contacts')) THEN
        -- SELECT * INTO #multiples 
        -- FROM (
        --     SELECT * FROM (
        --         SELECT COUNT(*), subject_id, contact_type
        --         FROM (
        --             SELECT
        --                 subject_rec_id AS subject_id,
        --                 subject_contact_address1_type AS contact_type
        --             FROM migration.tbl_subject_contacts AS src
        --             WHERE src.subject_rec_id IN (
        --                 SELECT id
        --                 FROM adrc.tbl_subject
        --             )
        --         )
        --     GROUP BY subject_id, contact_type
        --     )
        --     WHERE count > 1
        -- ) AS X
        
        IF (SELECT COUNT(*) FROM multiples) > 0 THEN
            RAISE NOTICE 'migration.tbl_subject__contacts has multiple entries with the same subject_id and contact_type.\n
            only the first '
            FOR items IN SELECT * FROM multiples LOOP
                RAISE NOTICE 'multiple matches for subject_id: % and contact_type %'
            END LOOP;
        END IF;

        DROP TABLE multiples;

        WITH checkedS AS (
            SELECT
                subject_rec_id AS subject_id,
                subject_contact_address1_type AS contact_type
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
                id = s.id,
                create_date = s.create_date,
                create_by = s.create_by,
                subject_id = s.subject_id
        WHEN MATCHED AND (SELECT COUNT(*) FROM checkedS WHERE checkedS.subject_id = s.subject_id AND checked.contact_type = s.contact_type) > 1 THEN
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
