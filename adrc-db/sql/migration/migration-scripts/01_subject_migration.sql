--gah
DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_staff')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_staff')) THEN
        MERGE INTO adrc.tbl_staff t
        USING (
            SELECT * FROM migration.tbl_subject
            ORDER BY subject_rec_id
        ) s
            ON t.id = s.subject_rec_id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.subject_rec_id,
                create_date = COALESCE(s.create_date, CURRENT_TIMESTAMP),
                create_by = COALESCE(s.create_by, ''),
                first_name = s.subject_fname,
                middle_name = COALESCE(s.subject_mname, ''),
                last_name = s.subject_lname,
                adrc_long_id = s."Regtryid"
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    create_date,
                    create_by,
                    first_name,
                    middle_name,
                    last_name,
                    adrc_long_id
                )
            VALUES
            (
                s.subject_rec_id,
                COALESCE(s.create_date, CURRENT_TIMESTAMP),
                COALESCE(s.create_by, ''),
                s.subject_fname,
                COALESCE(s.subject_mname, ''),
                s.subject_lname,
                s."Regtryid"
            );
            
        SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));

        CREATE SEQUENCE adrc.seq_non_hispanic_adrc_long_id;
        SELECT SETVAL('adrc.seq_non_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 3000 AND 3999));

        CREATE SEQUENCE adrc.seq_hispanic_adrc_long_id;
        SELECT SETVAL('adrc.seq_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 8000 AND 8999));

        CREATE SEQUENCE adrc.seq_young_onset_adrc_long_id;
        SELECT SETVAL('adrc.seq_young_onset_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 19000 AND 19999));
    END IF;
END
$$;
