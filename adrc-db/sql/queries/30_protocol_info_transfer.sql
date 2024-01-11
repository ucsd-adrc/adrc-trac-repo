UPDATE adrc.tbl_protocol AS dest
SET (
    -- general_info section
    primary_investigator_id,
    secondary_investigator_id,
    funding_src_id,
    funding_start_date,
    funding_end_date,
    grant_key,
    "ucsd_IRB_key",
    "ucsd_IRB_initial_approval_date",
    "ucsd_IRB_current_approval_date",
    "ucsd_IRB_expire_date",
    enrollment_start_date,
    enrollment_end_date,
    assigned_subjects_count,

    -- subject_type section
    adrc_enroll_is_necessary,
    subject_dx_normal,
    subject_dx_mci,
    subject_dx_ad,
    subject_dx_dlb,
    subject_dx_pdd,
    subject_dx_ftd,
    subject_dx_pdmci,
    subject_dx_psp,
    subject_dx_cbd,

    subject_age_min,
    subject_age_max,
    subject_moca_min,
    subject_moca_max,
    subject_mmse_min,
    subject_mmse_max,

    subject_lang_english,
    subject_lang_spanish,
    subject_lang_bilingual,

    -- study_procedure section
    scanner_type_id,
    scanner_location,
    require_blood_work,
    require_mri,
    require_neuropsych_testing,
    require_lumbar_puncture,

    -- Still need to figure out how to map existing pet to tau/amyloids
    -- require_pet_tau,
    -- require_pet_amyloid,

    -- New fields, don't exist in the db yet.
    -- require_skin_biopsy,
    -- require_brain_autopsy,

    require_other,
    require_other_note
) = (
SELECT
    primary_investigator_rec_id         AS primary_investigator_id,
    secondary_investigator_rec_id       AS secondary_investigator_id,
    B.id                                AS funding_src_id,
    funding_period_begin                AS funding_start_date,
    funding_period_end                  AS funding_end_date,
    grant_number                        AS grant_key,
    "protocol_ucsd_IRB_Number"          AS "ucsd_IRB_key",
    "protocol_ucsd_IRB_submit_date"     AS "ucsd_IRB_initial_approval_date",
    "protocol_ucsd_IRB_approval_date"   AS "ucsd_IRB_current_approval_date",
    "protocol_ucsd_IRB_expire_date"     AS "ucsd_IRB_expire_date",
    enrollment_period_start_date        AS enrollment_start_date,
    enrollment_period_end_date          AS enrollment_end_date,
    protocol_number_of_subjects         AS assigned_subjects_count,
    adrc_enroll_necessary_yes           AS adrc_enroll_is_necessary,

    dx_normal   AS subject_dx_normal,
    dx_mci      AS subject_dx_mci,
    dx_ad       AS subject_dx_ad,
    dx_dlb      AS subject_dx_dlb,
    dx_pdd      AS subject_dx_pdd,
    dx_ftd      AS subject_dx_ftd,
    dx_pdmci    AS subject_dx_pdmci,
    dx_psp      AS subject_dx_psp,
    dx_cbd      AS subject_dx_cbd,
    age_min     AS subject_age_min,
    age_max     AS subject_age_max,
    moca_min    AS subject_moca_min,
    moca_max    AS subject_moca_max,
    mmse_min    AS subject_mmse_min,
    mmse_max    AS subject_mmse_max,

    -- attempt to transcribe existing multiple switches for language into a combo table:
    -- CASE 
    --     WHEN src.english_only = 0x01 THEN (SELECT id FROM adrc.combo_subject_language WHERE enum = 'English Only')
    --     WHEN src.spanish_only = 0x01 THEN (SELECT id FROM adrc.combo_subject_language WHERE enum = 'Spanish Only')
    --     WHEN src.english_and_spanish = 0x01 THEN (SELECT id FROM adrc.combo_subject_language WHERE enum = 'Bilingual (English + Spanish)')
    -- END AS subject_language_id,
    english_only        AS subject_lang_english,
    spanish_only        AS subject_lang_spanish,
    english_and_spanish AS subject_lang_bilingual,

    C.id                    AS scanner_type_id,
    "scannerLocation"       AS scanner_location,
    require_blood           AS require_blood_work,
    protocol_requires_mri   AS require_mri,
    require_neuropsych      AS require_neuropsych_testing,
    protocol_requires_lp    AS require_lumbar_puncture,
    src.require_other,
    src.require_other_note
)
FROM transfer.tbl_protocol AS src
LEFT JOIN adrc.combo_funding_src AS B
    ON src.funding_source = B.enum
LEFT JOIN adrc.combo_scanner_type AS C
    ON src."scannerType" = C.enum
WHERE dest.id = protocol_rec_id;

SELECT setval('adrc.tbl_protocol_id_seq', (SELECT max(id) FROM adrc.tbl_protocol));