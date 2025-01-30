DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_contacts')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_contacts')) THEN
        INSERT INTO adrc.tbl_subject_contacts
        (
            subject_id
        )
        SELECT
            subject_rec_id AS subject_id
        FROM migration.tbl_subject_contacts;

        SELECT SETVAL('adrc.tbl_subject_contacts_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts));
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
--         MERGE INTO adrc.tbl_subject_contacts t
--         USING (
--             SELECT
--                 subject_rec_id AS subject_id
--             FROM migration.tbl_subject_contacts
--         ) s
--             ON t.subject_id = s.subject_id
--         WHEN MATCHED THEN
--             UPDATE SET
--                 subject_id = s.subject_id, 
--         WHEN NOT MATCHED THEN
--             INSERT
--                 (
--                     subject_id,
--                 )
--             VALUES
--             (
--                 s.subject_id,
--             );
            
--         SELECT SETVAL('adrc.tbl_subject_contacts_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts));
--     END IF;
-- END
-- $$;