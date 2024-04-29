UPDATE adrc.tbl_subject
SET 
  first_name = 'Jeff',
  middle_name = 'Dawn',
  last_name = 'Jerry',
  dob = '1990-01-01',
  dod = '2023-05-15',
  demographic_country_origin = 'USA',
  hispanic = 'Yes', 
  education_level = 2,
  demographic_language_testing = 'English',
  demographic_procedure_agree_consent_autopsy_signed = 'Yes',
  demographic_procedure_agree_consent_imaging = 'Yes',
  demographic_procedure_agree_consent_imaging_con = 'Yes',
  demographic_procedure_agree_consent_imaging_note = 'Yes',
  demographic_procedure_agree_lumbar_puncture = 'Yes',
  demographic_procedure_agree_lumbar_puncture_con = 'Yes',
  demographic_procedure_agree_consent_lumbar_puncture_note = 'Yes',
  demographic_procedure_agree_consent_amyloid_imaging = 'Yes',
  demographic_procedure_agree_consent_pet_note = 'Yes',
  demographic_procedure_agree_consent_amyloid_imaging_con = 'Yes'
WHERE id = 101;

INSERT INTO adrc.tbl_subject_contacts (
    subject_id, 
    contact_type, 
    email_primary, 
    email_secondary, 
    tel_home, 
    tel_work, 
    tel_mobile, 
    preferred_phone
) 
VALUES (
    101, 
    'Informant', 
    'john@example.com', 
    'jane@example.com', 
    '1234567890', 
    '0987654321', 
    '9876543210', 
    '1234567890'
);

INSERT INTO adrc.tbl_subject_screen (
    subject_id, 
    ms_stroke, 
    ms_stroke_memo, 
    ms_cancer, 
    ms_cancer_memo, 
    ms_diabetes_insulinDep, 
    ms_HeadTraum_wloss, 
    ms_trauma_comment, 
    ms_psychiatric_dx, 
    ms_psychiatric_dx_memo, 
    ms_dementia_dx, 
    ms_dementia_dx_memo, 
    ms_mci_dx, 
    ms_mci_dx_memo, 
    AD_disease_modifying, 
    AD_disease_modifying_memo, 
    AD_symptomatic, 
    AD_symptomatic_memo, 
    ms_famhxad, 
    ADhx_comment
) 
VALUES (
    101, 
    'Yes', 
    'Stroke memo', 
    'No', 
    'temp_memo', 
    'Yes', 
    'No', 
    'temp_trauma', 
    'Yes', 
    'Psychiatric dx memo', 
    'No', 
    'temp_dementia', 
    'Yes', 
    'MCI dx memo', 
    'Yes', 
    'Disease modifying memo', 
    'No', 
    'symp_memo', 
    'Yes', 
    'ADhx comment'
);

INSERT INTO adrc.tbl_recruitment (
    subject_id, 
    referral_source_combo, 
    referral_is_nonprof_combo, 
    facilitating_program_combo, 
    initial_contact_date, 
    referring_physician_name, 
    referral_comments
) 
VALUES (
    101, 
    'Internet', 
    'Yes', 
    'No', 
    '2023-01-01', 
    'Dr. Smith', 
    'Referral comments'
);

INSERT INTO adrc.tbl_visits (
    subject_id,
    drs,
    moca,
    mmse,
    cdr_glob,
    visit_date,
    lm_date,
    lm_immediate_recall,
    lm_delayed_recall,
    cs_date,
    cs_immediate_recall,
    cs_delayed_recall,
    source_protocol,
    subjective_complaint_date,
    subjective_complaint,
    cog_comment,
    moca_mis,
    t_moca
) 
VALUES (
    101,
    2,
    24,
    28,
    4,
    '2023-05-01',
    '2023-05-01',
    4,
    5,
    '2023-05-01',
    3,
    4,
    1,
    '2023-04-01',
    'Subjective complaint',
    'Cognitive comment',
    1,
    26
);
