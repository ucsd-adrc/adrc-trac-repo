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
        FROM migration.tbl_subject_contacts AS src
        WHERE src.subject_rec_id IN (
            SELECT id
            FROM adrc.tbl_subject
        );

        SELECT SETVAL('adrc.tbl_subject_contacts_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts));
    ELSE
        RAISE NOTICE 'tbl_subject_contacts in 09_subject_contacts_migration.sql missing, skipped';
    END IF;
END
$$;
