DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migrations'
    AND TABLE_NAME = 'tbl_recruitment_med_record_request')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_recruitment_med_record')) THEN
        MERGE INTO adrc.tbl_recruitment_med_record t
        USING (
            SELECT
                recruitment_med_record_request_rec_id AS id,
                COALESCE(create_date, CURRENT_DATE) AS create_date,
                COALESCE(create_by, '') AS create_by,
                subject_rec_id AS subject_id,
                staff_rec_id AS staff_id,
                recruitment_med_record_request_date AS request_date,
                recruitment_med_record_response_date AS response_date,
                recruitment_med_record_request_note AS request_note
            FROM migration.tbl_recruitment_med_record_request AS src
            WHERE src.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
            ORDER BY recruitment_med_record_request_rec_id
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                create_date = s.create_date,
                create_by = s.create_by,
                subject_id = s.subject_id,
                staff_id = s.staff_id,
                request_date = s.request_date,
                response_date = s.response_date,
                request_note = s.request_note
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    create_date,
                    create_by,
                    subject_id,
                    staff_id,
                    request_date,
                    response_date,
                    request_note
                )
            VALUES
            (
                s.id,
                s.create_date,
                s.create_by,
                s.subject_id,
                s.staff_id,
                s.request_date,
                s.response_date,
                s.request_note
            );
            
        SELECT SETVAL('adrc.tbl_recruitment_med_record_id_seq', (SELECT MAX(id) FROM adrc.tbl_recruitment_med_record));
    ELSE
        RAISE NOTICE 'migration.tbl_recruitment_med_record_request or adrc.tbl_recruitment_med_record in 10_subject_recruitment_med_record_migration.sql missing, skipped';
    END IF;
END
$$;
