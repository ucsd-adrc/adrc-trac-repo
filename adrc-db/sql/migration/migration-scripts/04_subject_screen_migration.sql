-- TODO UNSURE DISCUSS unique subject id too.

-- DO
-- $$
-- BEGIN
--     IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
--     WHERE TABLE_SCHEMA = 'migration'
--     AND TABLE_NAME = 'tbl_subject_screen')
--     AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
--     WHERE TABLE_SCHEMA = 'adrc'
--     AND TABLE_NAME = 'tbl_subject_screen')) THEN
--         INSERT INTO adrc.tbl_subject_screen
--         (
--             subject_id
--         )
--         SELECT subject_rec_id
--         FROM migration.tbl_subject_screen
--         ORDER BY subject_screen_rec_id;
--     END IF;
-- END
-- $$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_screen')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_screen')) THEN
        MERGE INTO adrc.tbl_subject_screen t
        USING (
            SELECT subject_rec_id AS subject_id
            FROM migration.tbl_subject_screen AS a
            WHERE a.subject_rec_id IN (
                SELECT subject_id
                FROM adrc.tbl_subject
            )
            ORDER BY subject_screen_rec_id
        ) s
            ON t.subject_id = s.subject_id
        WHEN MATCHED THEN
            UPDATE SET
                subject_id = s.subject_id,
        WHEN NOT MATCHED THEN
            INSERT
                (
                    subject_id
                )
            VALUES
            (
                s.subject_id
            );
    END IF;
END
$$;
