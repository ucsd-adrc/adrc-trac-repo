DO
$$
DECLARE
    r RECORD;
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject')) THEN
        -- Pre-check 1: Warn if false duplicate INSERT errors when middle name doesn't match but the rest of the fields do
        -- middle names are a common mismatch and might cause unnecessary inserts
        FOR r IN
            SELECT
                t.id AS existing_id,
                t.first_name,
                t.middle_name,
                t.last_name,
                s.subject_rec_id AS incoming_id,
                s.subject_fname AS incoming_first_name,
                COALESCE(s.subject_mname, '') AS incoming_middle_name,
                s.subject_lname AS incoming_last_name
            FROM adrc.tbl_subject t
            JOIN (
                SELECT
                    subject_rec_id,
                    subject_fname,
                    COALESCE(subject_mname, '') AS subject_mname,
                    subject_lname,
                    subject_demographic_dob
                FROM migration.tbl_subject
            ) s
            ON (
                t.id = s.subject_rec_id
                AND LOWER(REGEXP_REPLACE(t.first_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_fname, '\s+', '', 'g'))
                AND LOWER(REGEXP_REPLACE(t.last_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_lname, '\s+', '', 'g'))
                AND DATE_TRUNC('month', t.dob) = DATE_TRUNC('month', s.subject_demographic_dob)
                AND LOWER(REGEXP_REPLACE(t.middle_name, '\s+', '', 'g')) != LOWER(REGEXP_REPLACE(COALESCE(s.subject_mname, ''), '\s+', '', 'g'))
            )
        LOOP
            RAISE WARNING 'Potential false duplicate warning due to attempt to INSERT a duplicate due to mismatched middle names (might explain any ID collision errors below): existing_id=%, existing_name=% % %, incoming_id=%, incoming name=% % %',
                        r.existing_id,
                        r.first_name,
                        r.middle_name,
                        r.last_name,
                        r.incoming_id,
                        r.incoming_first_name,
                        r.incoming_middle_name,
                        r.incoming_last_name;
        END LOOP;

        -- Pre-check 2: Warn of possible duplicates slipping into the system because of mismatched middle names
        -- middle names are a common mismatch and might cause unnecessary inserts
        -- these are especially important to catch because they can cause undetected duplicates to be isnerted
        FOR r IN
            SELECT
                t.id AS existing_id,
                t.first_name,
                t.middle_name,
                t.last_name,
                s.subject_rec_id AS incoming_id,
                s.subject_fname AS incoming_first_name,
                COALESCE(s.subject_mname, '') AS incoming_middle_name,
                s.subject_lname AS incoming_last_name
            FROM adrc.tbl_subject t
            JOIN (
                SELECT
                    subject_rec_id,
                    subject_fname,
                    COALESCE(subject_mname, '') AS subject_mname,
                    subject_lname,
                    subject_demographic_dob
                FROM migration.tbl_subject
            ) s
            ON (
                LOWER(REGEXP_REPLACE(t.first_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_fname, '\s+', '', 'g'))
                AND LOWER(REGEXP_REPLACE(t.last_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_lname, '\s+', '', 'g'))
                AND DATE_TRUNC('month', t.dob) = DATE_TRUNC('month', s.subject_demographic_dob)
                AND LOWER(REGEXP_REPLACE(t.middle_name, '\s+', '', 'g')) != LOWER(REGEXP_REPLACE(COALESCE(s.subject_mname, ''), '\s+', '', 'g'))
            )
        LOOP
            RAISE WARNING 'Potential undetected duplicate could get inserted INSERTed due to mismatched middle names: existing_id=%, existing_name=% % %, incoming_id=%, incoming name=% % %',
                        r.existing_id,
                        r.first_name,
                        r.middle_name,
                        r.last_name,
                        r.incoming_id,
                        r.incoming_first_name,
                        r.incoming_middle_name,
                        r.incoming_last_name;
        END LOOP;

        -- Pre-check 3: Raise exception if predict inserts on any entries w/ adrc_long_id ("Regtryid") conflicting w/ id in TRAC
        -- requires user to fix the data in migration.tbl_subject before running this script
        FOR r IN
            SELECT
                s.subject_rec_id AS incoming_id,
                s.subject_fname,
                COALESCE(s.subject_mname, '') AS middle_name,
                s.subject_lname,
                s.subject_demographic_dob AS dob,
                s."Regtryid" AS adrc_long_id
            FROM migration.tbl_subject s
            WHERE EXISTS (
                SELECT 1 FROM adrc.tbl_subject t
                WHERE t.adrc_long_id = s."Regtryid"
                AND NOT (
                    LOWER(REGEXP_REPLACE(t.first_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_fname, '\s+', '', 'g'))
                    AND LOWER(REGEXP_REPLACE(t.middle_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(COALESCE(s.subject_mname, ''), '\s+', '', 'g'))
                    AND LOWER(REGEXP_REPLACE(t.last_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_lname, '\s+', '', 'g'))
                    AND DATE_TRUNC('month', t.dob) = DATE_TRUNC('month', s.subject_demographic_dob)
                )
            )
        LOOP
            RAISE EXCEPTION 'Stopping subject migration due to conflicting adrc_long_id on what was identified as a NEW ENTRY. Please fix this before running the script: incoming_id=%, name=% % %, dob=%, adrc_long_id=%',
                        r.incoming_id,
                        r.subject_fname,
                        r.middle_name,
                        r.subject_lname,
                        r.dob,
                        r.adrc_long_id;
        END LOOP;

        -- Pre-check 4: Warn if matching name and NULL incoming dob (potential overwrite of "false duplicates")
        FOR r IN
            SELECT
                t.id AS existing_id,
                t.first_name,
                t.middle_name,
                t.last_name,
                s.subject_rec_id AS incoming_id,
                s.subject_fname AS incoming_first_name,
                COALESCE(s.subject_mname, '') AS incoming_middle_name,
                s.subject_lname AS incoming_last_name
            FROM adrc.tbl_subject t
            JOIN (
                SELECT
                    subject_rec_id,
                    subject_fname,
                    COALESCE(subject_mname, '') AS subject_mname,
                    subject_lname
                FROM migration.tbl_subject
                WHERE subject_demographic_dob IS NULL
            ) s
            ON (
                LOWER(REGEXP_REPLACE(t.first_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_fname, '\s+', '', 'g'))
                AND LOWER(REGEXP_REPLACE(t.middle_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(COALESCE(s.subject_mname, ''), '\s+', '', 'g'))
                AND LOWER(REGEXP_REPLACE(t.last_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_lname, '\s+', '', 'g'))
            )
        LOOP
            RAISE WARNING 'Potential overwrite on "false duplicate" (i.e. evil twin) subject found with NULL DOB: existing_id=%, incoming_id=%, name=% % %',
                        r.existing_id,
                        r.incoming_id,
                        r.first_name,
                        r.middle_name,
                        r.last_name;
        END LOOP;

        -- Pre-check 5: Warn about potential false duplicate INSERT errors due to NULL existing dob (rest of fields match)
        FOR r IN
            SELECT
                t.id AS existing_id,
                t.first_name,
                t.middle_name,
                t.last_name,
                s.subject_rec_id AS incoming_id,
                s.subject_fname AS incoming_first_name,
                COALESCE(s.subject_mname, '') AS incoming_middle_name,
                s.subject_lname AS incoming_last_name,
                dob,
                s.subject_demographic_dob AS incoming_dob
            FROM adrc.tbl_subject t
            JOIN (
                SELECT
                    subject_rec_id,
                    subject_fname,
                    COALESCE(subject_mname, '') AS subject_mname,
                    subject_lname,
                    subject_demographic_dob 
                FROM migration.tbl_subject
            ) s
            ON (
                LOWER(REGEXP_REPLACE(t.first_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_fname, '\s+', '', 'g'))
                AND LOWER(REGEXP_REPLACE(t.middle_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(COALESCE(s.subject_mname, ''), '\s+', '', 'g'))
                AND LOWER(REGEXP_REPLACE(t.last_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.subject_lname, '\s+', '', 'g'))
                AND dob IS NULL
            )
        LOOP
            RAISE WARNING 'Potential false duplicate warning due to attempt to INSERT a duplicate due to NULL existing DOB (might explain any id conflict errors below): existing_id=%, existing_name=% % %, existing_dob = %, incoming_id=%, incoming name=% % %, incoming_dob = %',
                        r.existing_id,
                        r.first_name,
                        r.middle_name,
                        r.last_name,
                        r.dob,
                        r.incoming_id,
                        r.incoming_first_name,
                        r.incoming_middle_name,
                        r.incoming_last_name,
                        r.incoming_dob;
        END LOOP;

        MERGE INTO adrc.tbl_subject t
        USING (
            SELECT
                subject_rec_id AS id,
                COALESCE(create_date, CURRENT_TIMESTAMP) AS create_date,
                COALESCE(create_by, '') AS create_by,
                subject_fname AS first_name,
                COALESCE(subject_mname, '') AS middle_name,
                subject_lname AS last_name,
                "Regtryid" AS adrc_long_id,
                subject_demographic_dob AS dob
            FROM migration.tbl_subject
            ORDER BY id, create_date DESC
        ) s
            ON (
                LOWER(REGEXP_REPLACE(t.first_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.first_name, '\s+', '', 'g'))
                AND LOWER(REGEXP_REPLACE(t.last_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.last_name, '\s+', '', 'g'))
                AND LOWER(REGEXP_REPLACE(t.middle_name, '\s+', '', 'g')) = LOWER(REGEXP_REPLACE(s.middle_name, '\s+', '', 'g'))
                AND DATE_TRUNC('month', t.dob) = DATE_TRUNC('month', s.dob)
            )
        WHEN MATCHED THEN
            UPDATE SET
                create_date = s.create_date,
                create_by = s.create_by,
                first_name = COALESCE(s.first_name, t.first_name),
                middle_name = s.middle_name,
                last_name = COALESCE(s.last_name, t.last_name),
                adrc_long_id = s.adrc_long_id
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
                s.id,
                s.create_date,
                s.create_by,
                s.first_name,
                s.middle_name,
                s.last_name,
                s.adrc_long_id
            );
            
        PERFORM SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));
        
        IF NOT EXISTS (SELECT to_regclass('adrc.seq_non_hispanic_adrc_long_id')) THEN
            CREATE SEQUENCE adrc.seq_non_hispanic_adrc_long_id;
        END IF;

        PERFORM SETVAL('adrc.seq_non_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 3000 AND 3999));

        IF NOT EXISTS (SELECT to_regclass('adrc.seq_hispanic_adrc_long_id')) THEN
            CREATE SEQUENCE adrc.seq_hispanic_adrc_long_id;
        END IF;

        PERFORM SETVAL('adrc.seq_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 8000 AND 8999));

        IF NOT EXISTS (SELECT to_regclass('adrc.seq_young_onset_adrc_long_id')) THEN
            CREATE SEQUENCE adrc.seq_young_onset_adrc_long_id;
        END IF;
        
        PERFORM SETVAL('adrc.seq_young_onset_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 19000 AND 19999));
    ELSE
        RAISE NOTICE 'tbl_subject in 01_subject_migration.sql missing, skipped';
    END IF;
END
$$;
