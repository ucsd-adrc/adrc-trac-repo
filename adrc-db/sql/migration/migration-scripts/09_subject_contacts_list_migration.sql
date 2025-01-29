DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_contacts_list')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_contacts_list')) THEN
        MERGE INTO adrc.tbl_subject_contacts_list t
        USING (
            SELECT
                "ID" AS id,
                regtryid AS adrc_long_id
            FROM transfer.tbl_subject_contacts_list;
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                adrc_long_id = s.adrc_long_id
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    adrc_long_id
                )
            VALUES
            (
                s.id,
                s.adrc_long_id
            );
            
        SELECT SETVAL('adrc.tbl_subject_contacts_list_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts_list));
    END IF;
END
$$;
