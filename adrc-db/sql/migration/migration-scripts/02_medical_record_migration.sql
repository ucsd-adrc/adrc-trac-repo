DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_medical_record')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_medical_record')) THEN
        -- MERGE INTO adrc.tbl_medical_record t
        -- USING (
        --     SELECT
        --         staff_organization AS organization,
        --         mr_tel,
        --         mr_fax
        --     FROM migration.tbl_medical_record
        -- ) s
        --     ON t.organization = s.organization
        -- WHEN MATCHED THEN
        --     UPDATE SET
        --         organization = s.organization,
        --         mr_tel = s.mr_tel,
        --         mr_fax = s.mr_fax
        -- WHEN NOT MATCHED THEN
        --     INSERT
        --         (
        --             organization,
        --             mr_tel,
        --             mr_fax
        --         )
        --     VALUES
        --     (
        --         s.organization,
        --         s.mr_tel,
        --         s.mr_fax
        --     );
    ELSE
        RAISE NOTICE 'tbl_medical_record in 02_medical_record_migration.sql missing, skipped';
    END IF;
END
$$;
