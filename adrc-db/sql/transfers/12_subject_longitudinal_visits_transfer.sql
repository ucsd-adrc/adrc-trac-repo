UPDATE adrc.tbl_visits AS dest
SET
    yr_in_study = COALESCE(src.yrinstudy, 0),
    uds_yr = COALESCE(src."UDSyr", 0),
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
    diagnosis_call_date = src."DiagnosisCallMade",
    diagnosis_call_note = src."DiagnosisCallNote",
    diagnosis_letter_send_date = src."DiagnosisLetterSent",
    feedback_letter_send_date = src."FeedbackLetterSent",
    apt_letter_send_date = src."AptLetterSent",
    visit_transportation_provided = src.visit_transportation_provided,
    compensation_made = src.visit_voucher_status,
    compensation_note = src.visit_voucher_status_comment
FROM transfer.tbl_visits AS src
WHERE dest.id = src.visit_rec_id;

SELECT SETVAL('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));
