-- cannot update because visit_rec_id is not consistent
-- 08_visit_migration originally
-- pull order of visit_migration to be after all updates to subjct_screen (after 31)
-- hold off on visit_date and yr_in_study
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
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_screen')) THEN
        INSERT INTO adrc.tbl_visits
        (
            create_date,
            create_by,
            subject_id,
            -- vv from 12_longitudinal_visits_migration
            uds_yr,
            exam_date,
            visit_coordinator,
            visit_md,
            psych_date,
            visit_psychometrist,
            biometrics_date,
            visit_biometrist,
            ncrad_date_collected,
            ncrad_date_sent,
            local_lab_date_sent,
            notes,
            diagnosis_call_made,
            diagnosis_call_note,
            diagnosis_letter_sent,
            feedback_letter_sent,
            apt_letter_sent,
            visit_transportation_provided,
            compensation_made,
            compensation_note,
            -- vv from 18_score_bbl_migration
            yr_in_study,
            mmse_date,
            mmse,
            moca_date,
            moca,
            drs_date,
            drs,
            dx_date,
            dx,
            cdr_date,
            cdr_glob ,
            neuro_dx
        ) SELECT
            COALESCE(src.create_date, CURRENT_DATE) AS create_date,
            COALESCE(src.create_by, '') AS create_by,
            src.subject_rec_id AS subject_id,
            -- vv from 12_longitudinal_visits_migration
            COALESCE(src."UDSyr", 0) AS uds_yr,
            src."Exam" AS exam_date,
            src.visit_nurse AS visit_coordinator,
            src."visit_MD" AS visit_md,
            src."PsychDate" AS psych_date,
            src.visit_psychometrist AS visit_psychometrist,
            src."BiometricsDate" AS biometrics_date,
            src.visit_biometrist AS visit_biometrist,
            src."NCRADDateCollected" AS ncrad_date_collected,
            src."NCRADDateSent" AS ncrad_date_sent,
            src."LocalLabDateSent" AS local_lab_date_sent,
            src.notes AS notes,
            src."DiagnosisCallMade" AS diagnosis_call_made,
            src."DiagnosisCallNote" AS diagnosis_call_note,
            src."DiagnosisLetterSent" AS diagnosis_letter_sent,
            src."FeedbackLetterSent" AS feedback_letter_sent,
            src."AptLetterSent" AS apt_letter_sent,
            src.visit_transportation_provided AS visit_transportation_provided,
            src.visit_voucher_status AS compensation_made,
            src.visit_voucher_status_comment AS compensation_note,
            -- vv from 18_score_bbl_migration
            src.yrinstudy AS yr_in_study,
            src."MMSEDate" AS mmse_date,
            src."MMSE" AS mmse,
            src."MOCADate" AS moca_date,
            src."MOCA" AS moca,
            src."DRSdate" AS drs_date,
            src."DRS" as drs,
            src."DXdate" AS dx_date,
            src."DX" as dx,
            src."CDRDate" AS cdr_date,
            src."CDRGLOB" AS cdr_glob,
            src."NEURODX" AS neuro_dx
        FROM migration.tbl_visits as src
        WHERE src.subject_rec_id IN (
            SELECT id
            FROM adrc.tbl_subject
        );

        UPDATE adrc.tbl_visits AS dest
        SET
            neuro_date = 
            CASE
                WHEN (src."NEUROdate" IS NOT NULL AND src."NEUROdate" != neuro_date) THEN src."NEUROdate"
                ELSE neuro_date
            END
        FROM migration.tbl_visits AS src
        WHERE src.subject_rec_id IN (
            SELECT id
            FROM adrc.tbl_subject
        );

        -- Q (sue) : why is it pulling from migration, change to adrc? that could lead to empty...
        -- A (akar): we should check both. We'll do adrc here to set existing values and then we'll do migrations below to set new values
        UPDATE adrc.tbl_visits AS dest2
        SET
            visit_date = adrc.try_date_cast(src2.contact_diagnosis_date::varchar)
        FROM adrc.tbl_subject_screen AS src2
        WHERE dest2.subject_id = src2.subject_id;

        PERFORM SETVAL('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));
    ELSE
        RAISE NOTICE 'tbl_visits or tbl_subject_screen in 32_visit_migration.sql missing, skipped';
    END IF;

    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_visits')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_screen')) THEN
        UPDATE adrc.tbl_visits AS dest2
        SET
            visit_date = adrc.try_date_cast(src2.contact_diagnosis_date::varchar)
        FROM migration.tbl_subject_screen AS src2
        WHERE dest2.subject_id = src2.subject_rec_id;

        PERFORM SETVAL('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));
    ELSE
        RAISE NOTICE 'migration.tbl_visits & migration.tbl_subject_screen in 32_visit_migration.sql missing, skipped';
    END IF;
END
$$;
