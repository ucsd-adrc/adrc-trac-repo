--EXTRANEOUS AND WRONG

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_visits')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_visits')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_screen')) THEN
        UPDATE adrc.tbl_visits as dest
        SET
            yr_in_study = src.yrinstudy,
            mmse_date = src."MMSEDate",
            mmse = src."MMSE",
            moca_date = src."MOCADate",
            moca = src."MOCA",
            drs_date = src."DRSdate",
            drs = src."DRS",
            dx_date = src."DXdate",
            dx = src."DX",
            cdr_date = src."CDRDate",
            cdr_glob = src."CDRGLOB",
            neuro_date =
            CASE
                WHEN (src."NEUROdate" IS NOT NULL AND src."NEUROdate" != neuro_date) THEN src."NEUROdate"
                ELSE neuro_date
            END,
            neuro_dx = src."NEURODX"
        FROM migration.tbl_visits AS src
        WHERE dest.id = src.visit_rec_id;
        
        UPDATE adrc.tbl_visits AS dest2
        SET
            visit_date = src2.contact_diagnosis_date
        FROM migration.tbl_subject_screen AS src2
        WHERE dest2.subject_id = src2.subject_rec_id;

        PERFORM SETVAL('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));
    ELSE
        RAISE NOTICE 'One or more tables needed in 18_score_bbl_migration.sql missing, skipped';
    END IF;
END
$$;
