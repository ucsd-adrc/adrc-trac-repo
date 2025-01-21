-- TODO: CONFIRM WE WANT THIS AND THE COMBO ONE

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_aduser')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_aduser')) THEN
        MERGE INTO adrc.tbl_aduser t
        USING migration.tbl_aduser s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                aduser = s.aduser,
                auth_level = s.auth_level
                authorized_protocol_ids = s.authorized_protocol_ids
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    aduser,
                    auth_level,
                    authorized_protocol_ids
                )
            VALUES
            (
                s.id,
                s.aduser,
                s.auth_level,
                s.authorized_protocol_ids
            );
    END IF;
END
$$;
