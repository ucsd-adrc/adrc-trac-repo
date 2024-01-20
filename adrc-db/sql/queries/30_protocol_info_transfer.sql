UPDATE adrc.tbl_protocol AS dest
SET
    primary_investigator_id             = primary_investigator_rec_id,
    secondary_investigator_id           = secondary_investigator_rec_id,
    funding_src_id                      = B.id,
    funding_start_date                  = funding_period_begin,
    funding_end_date                    = funding_period_end,
    grant_key                           = grant_number,
    "ucsd_IRB_key"                      = "protocol_ucsd_IRB_Number",
    "ucsd_IRB_initial_approval_date"    = "protocol_ucsd_IRB_submit_date",
    "ucsd_IRB_current_approval_date"    = "protocol_ucsd_IRB_approval_date",
    "ucsd_IRB_expire_date"              = "protocol_ucsd_IRB_expire_date",
    enrollment_start_date               = enrollment_period_start_date,
    enrollment_end_date                 = enrollment_period_end_date,
    assigned_subjects_count             = protocol_number_of_subjects,
    adrc_enroll_is_necessary            = adrc_enroll_necessary_yes,
    subject_dx_normal                   = dx_normal,
    subject_dx_mci                      = dx_mci,
    subject_dx_ad                       = dx_ad,
    subject_dx_dlb                      = dx_dlb,
    subject_dx_pdd                      = dx_pdd,
    subject_dx_ftd                      = dx_ftd,
    subject_dx_pdmci                    = dx_pdmci,
    subject_dx_psp                      = dx_psp,
    subject_dx_cbd                      = dx_cbd,
    subject_age_min                     = age_min,
    subject_age_max                     = age_max,
    subject_moca_min                    = moca_min,
    subject_moca_max                    = moca_max,
    subject_mmse_min                    = mmse_min,
    subject_mmse_max                    = mmse_max,

    -- attempt to transcribe existing multiple switches for language into a combo table:
    -- CASE 
    --     WHEN src.english_only = 0x01 THEN (SELECT id FROM adrc.combo_subject_language WHERE enum = 'English Only')
    --     WHEN src.spanish_only = 0x01 THEN (SELECT id FROM adrc.combo_subject_language WHERE enum = 'Spanish Only')
    --     WHEN src.english_and_spanish = 0x01 THEN (SELECT id FROM adrc.combo_subject_language WHERE enum = 'Bilingual (English + Spanish)')
    -- END AS subject_language_id,
    subject_lang_english        = english_only,
    subject_lang_spanish        = spanish_only,
    subject_lang_bilingual      = english_and_spanish,
    scanner_type_id             = C.id,
    scanner_location            = "scannerLocation",
    require_blood_work          = require_blood,
    require_mri                 = protocol_requires_mri,
    require_neuropsych_testing  = require_neuropsych,
    require_lumbar_puncture     = protocol_requires_lp,
    require_other               = src.require_other,
    require_other_note          = src.require_other_note
FROM transfer.tbl_protocol AS src
LEFT JOIN adrc.combo_funding_src AS B
    ON src.funding_source = B.enum
LEFT JOIN adrc.combo_scanner_type AS C
    ON src."scannerType" = C.enum
WHERE dest.id = protocol_rec_id;

SELECT setval('adrc.tbl_protocol_id_seq', (SELECT max(id) FROM adrc.tbl_protocol));