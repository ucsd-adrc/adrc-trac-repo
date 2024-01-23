INSERT INTO adrc.tbl_subject_medical
(
    subject_id,
    create_date,
    create_by,
    ms_stroke,
    ms_stroke_memo,
    ms_cancer,
    ms_cancer_memo,
    ms_diabetes_insulinDep,
    ms_HeadTraum_wloss,
    ms_trauma_comment,
    procedure_agree_lumbar_puncture_con,
    procedure_agree_consent_lumbar_puncture_note,
    procedure_agree_consent_imaging_con,
    procedure_agree_consent_imaging_note,
    procedure_agree_consent_amyloid_imaging_con,
    procedure_agree_consent_pet_note,
    ms_famhxad,
    ADhx_comment,
    last_dx,
    contact_dx
)
SELECT
    A.subject_rec_id                                                        AS subject_id,
    COALESCE(create_date, CURRENT_DATE)                                     AS create_date,
    COALESCE(create_by, '')                                                 AS create_by,
    A.ms_stroke                                                             AS ms_stroke,
    A.ms_stroke_memo                                                        AS ms_stroke_memo,
    A.ms_cancer                                                             AS ms_cancer,
    A.ms_cancer_memo                                                        AS ms_cancer_memo,
    A."ms_diabetes_insulinDep"                                              AS ms_diabetes_insulinDep,
    A."ms_HeadTraum_wloss"                                                  AS ms_HeadTraum_wloss,
    A.ms_trauma_comment                                                     AS ms_trauma_comment,
    B.subject_demographic_procedure_agree_lumbar_puncture_con               AS procedure_agree_lumbar_puncture_con,
    B.subject_demographic_procedure_agree_consent_lumbar_puncture_not       AS procedure_agree_consent_lumbar_puncture_note,
    B.subject_demographic_procedure_agree_consent_imaging_con               AS procedure_agree_consent_imaging_con,
    B.subject_demographic_procedure_agree_consent_imaging_note              AS procedure_agree_consent_imaging_note,
    B.subject_demographic_procedure_agree_consent_amyloid_imaging_con       AS procedure_agree_consent_amyloid_imaging_con,
    B.subject_demographic_procedure_agree_consent_pet_note                  AS procedure_agree_consent_pet_note,
    A.ms_famhxad                                                            AS ms_famhxad,
    A."ADhx_comment"                                                        AS ADhx_comment,
    B."LstDX"                                                               AS last_dx,
    A.contact_dx                                                            AS contact_dx
FROM transfer.tbl_subject_screen AS A
LEFT JOIN transfer.tbl_subject AS B
    ON A.subject_rec_id = B.subject_rec_id;

SELECT setval('adrc.tbl_subject_medical_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_medical));