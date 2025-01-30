-- UPDATE adrc.tbl_visits AS dest
-- SET
--     yr_in_study = src.yrinstudy,
--     uds_yr = src."UDSyr",
--     exam_date = src."Exam",
--     visit_coordinator = src.visit_nurse,
--     neuro_date = src."Neuro",
--     visit_md = src."visit_MD",
--     psych_date = src."PsychDate",
--     visit_psychometrist = src.visit_psychometrist,
--     biometrics_date = src."BiometricsDate",
--     visit_biometrist = src.visit_biometrist,
--     ncrad_date_collected = src."NCRADDateCollected",
--     ncrad_date_sent = src."NCRADDateSent",
--     local_lab_date_sent = src."LocalLabDateSent",
--     notes = src.notes,
--     diagnosis_call_made = src."DiagnosisCallMade",
--     diagnosis_call_note = src."DiagnosisCallNote",
--     diagnosis_letter_sent = src."DiagnosisLetterSent",
--     feedback_letter_sent = src."FeedbackLetterSent",
--     apt_letter_sent = src."AptLetterSent",
--     visit_transportation_provided = src.visit_transportation_provided,
--     compensation_made = src.visit_voucher_status,
--     compensation_note = src.visit_voucher_status_comment
-- FROM migration.tbl_visits AS src
-- WHERE dest.id = src.visit_rec_id;

-- SELECT SETVAL('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_visits')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_visits')) THEN
        UPDATE adrc.tbl_visits AS dest
        SET
            yr_in_study = src.yrinstudy,
            uds_yr = src."UDSyr",
            exam_date = src."Exam",
            visit_coordinator = src.visit_nurse,
            neuro_date = src."Neuro",
            visit_md = src."visit_MD",
            psych_date = src."PsychDate",
            visit_psychometrist = src.visit_psychometrist,
            biometrics_date = src."BiometricsDate",
            visit_biometrist = src.visit_biometrist,
            ncrad_date_collected = src."NCRADDateCollected",
            ncrad_date_sent = src."NCRADDateSent",
            local_lab_date_sent = src."LocalLabDateSent",
            notes = src.notes,
            diagnosis_call_made = src."DiagnosisCallMade",
            diagnosis_call_note = src."DiagnosisCallNote",
            diagnosis_letter_sent = src."DiagnosisLetterSent",
            feedback_letter_sent = src."FeedbackLetterSent",
            apt_letter_sent = src."AptLetterSent",
            visit_transportation_provided = src.visit_transportation_provided,
            compensation_made = src.visit_voucher_status,
            compensation_note = src.visit_voucher_status_comment
        FROM migration.tbl_visits AS src
        WHERE dest.id = src.visit_rec_id;

        SELECT SETVAL('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));
    END IF;
END
$$;
