DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject')) THEN
        UPDATE adrc.tbl_subject AS dest
        SET
            last_dx = src."LstDX"
        FROM migration.tbl_subject AS src
        WHERE dest.id = src.subject_rec_id;

        SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_screen')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_screen')) THEN
        UPDATE adrc.tbl_subject_screen AS dest
        SET
            contact_dx = src.contact_dx
        FROM migration.tbl_subject_screen AS src
        WHERE dest.subject_id = src.subject_rec_id;

        SELECT SETVAL('adrc.tbl_subject_screen_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_screen));
    END IF;
END
$$;
