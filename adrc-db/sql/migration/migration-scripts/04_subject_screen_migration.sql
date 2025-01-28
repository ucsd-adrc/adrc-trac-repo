-- TODO: Should I be matching id or subject_id?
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
            SELECT subject_rec_id
            FROM transfer.tbl_subject_screen
            ORDER BY subject_screen_rec_id;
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
