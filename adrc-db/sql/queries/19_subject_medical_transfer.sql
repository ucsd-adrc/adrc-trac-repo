UPDATE adrc.tbl_subject_screen AS dest
SET
    ms_stroke                                       = src.ms_stroke,
    ms_stroke_memo                                  = src.ms_stroke_memo,
    ms_cancer                                       = src.ms_cancer,
    ms_cancer_memo                                  = src.ms_cancer_memo,
    ms_diabetes_insulinDep                          = src."ms_diabetes_insulinDep",
    -- ms_diabetes_insulin_dep_memo                    = src."ms_diabetes_insulinDep_memo",
    ms_HeadTraum_wloss                              = src."ms_HeadTraum_wloss",
    ms_trauma_comment                               = src.ms_trauma_comment,
    ms_famhxad                                      = src.ms_famhxad,
    ADhx_comment                                    = src."ADhx_comment"
FROM transfer.tbl_subject_screen AS src
WHERE dest.subject_id = src.subject_rec_id;

SELECT setval('adrc.tbl_subject_screen_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_screen));

UPDATE adrc.tbl_subject AS dest
SET
    procedure_agree_lumbar_puncture_con             = src.subject_demographic_procedure_agree_lumbar_puncture_con,
    procedure_agree_consent_lumbar_puncture_note    = src.subject_demographic_procedure_agree_consent_lumbar_puncture_note,
    procedure_agree_consent_imaging_con             = src.subject_demographic_procedure_agree_consent_imaging_con,
    procedure_agree_consent_imaging_note            = src.subject_demographic_procedure_agree_consent_imaging_note,
    procedure_agree_consent_amyloid_imaging_con     = src.subject_demographic_procedure_agree_consent_amyloid_imaging_con,
    procedure_agree_consent_pet_note                = src.subject_demographic_procedure_agree_consent_pet_note
FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id;

SELECT setval('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));