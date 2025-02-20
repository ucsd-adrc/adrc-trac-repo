-- TODO FIX THIS!!
-- (subject_id, contact_type)
-- If 1 match = update
-- If > 1 match = insert (no updates), raise notice
-- -- new entries inserted but will not be visible
-- -- number of entries
-- -- subject_id, contact_type matched to
-- If no match = insert

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_contacts')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_contacts')) THEN
        MERGE INTO adrc.tbl_subject_contacts t
        USING (
            SELECT
                subject_rec_id AS subject_id,
                subject_contact_address1_type AS contact_type
            FROM migration.tbl_subject_contacts AS src
            WHERE src.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
        ) s
            ON (t.subject_id = s.subject_id AND t.contact_type = s.contact_type)
        WHEN MATCHED THEN
            IF (SELECT * FROM INFORMATION_SCHEMA.TABLES)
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
