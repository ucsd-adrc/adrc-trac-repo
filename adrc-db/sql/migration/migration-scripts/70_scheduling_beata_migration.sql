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
            subject_status_old = src.subject_status,
            subject_status_description = src.subject_status_description,
            ncrad_blood = src."NCRAD_blood"
        FROM migration.tbl_subject AS src
        WHERE dest.id = src.subject_rec_id;
    ELSE
        RAISE NOTICE 'tbl_subject in 70_scheduling_beata_migration.sql missing, skipped';
    END IF;
END
$$;
