UPDATE adrc.tbl_subject AS dest
SET
    guid                                                        = "GUID",
    ucsd_mrn                                                    = "subject_demographic_UCSD_med_rec_number",
    demographic_study_partner                                   = subject_demographic_study_partner,
    demographic_study_partner_adrcid                            = "Informant",
    demographic_consent_caregiver                               = subject_demographic_consent_caregiver,
    demographic_agree_consent_surrogate_signed                  = subject_demographic_agree_consent_surrogate_signed,
    surrogate_date                                              = "Surrogate_Date",
    consents_homebound                                          = subject_consents_homebound,
    demographic_access_to_transportation                        = subject_demographic_access_to_transportation,
    demographic_agree_to_release_address_to_driver              = subject_demographic_agree_transportation_info,
    demographic_agree_outside_contact                           = subject_demographic_agree_outside_contact,
    demographic_procedure_agree_experimental_medication         = subject_demographic_procedure_agree_experimental_medication,
    demographic_procedure_consent_autopsy                       = subject_demographic_procedure_consent_autopsy,
    demographic_procedure_consent_autopsy_eyes                  = subject_demographic_procedure_consent_autopsy_eyes,
    demographic_procedure_consent_autopsy_chord                 = subject_demographic_procedure_consent_autopsy_chord,
    demographic_procedure_agree_consent_imaging                 = subject_demographic_procedure_agree_consent_imaging,
    demographic_procedure_agree_consent_imaging_con             = subject_demographic_procedure_agree_consent_imaging_con,
    demographic_procedure_agree_consent_imaging_note            = subject_demographic_procedure_agree_consent_imaging_note,
    demographic_procedure_agree_lumbar_puncture                 = subject_demographic_procedure_agree_lumbar_puncture,
    demographic_procedure_agree_lumbar_puncture_con             = subject_demographic_procedure_agree_lumbar_puncture_con,
    demographic_procedure_agree_consent_lumbar_puncture_note    = subject_demographic_procedure_agree_consent_lumbar_puncture_note,
    demographic_procedure_agree_consent_amyloid_imaging         = subject_demographic_procedure_agree_consent_amyloid_imaging,
    demographic_procedure_agree_consent_amyloid_imaging_con     = subject_demographic_procedure_agree_consent_amyloid_imaging_con,
    demographic_procedure_agree_consent_pet_note                = subject_demographic_procedure_agree_consent_pet_note,
    demographic_procedure_agree_consent_saliva                  = subject_demographic_procedure_agree_consent_saliva,
    demographic_procedure_agree_consent_saliva_con              = subject_demographic_procedure_agree_consent_saliva_con,
    demographic_procedure_agree_consent_saliva_note             = subject_demographic_procedure_agree_consent_saliva_note,
    demographic_procedure_agree_consent_skin_punch              = subject_demographic_procedure_agree_consent_skin_punch,
    demographic_procedure_agree_consent_tcd_pwv                 = subject_demographic_procedure_agree_consent_tcd_pwv,
    demographic_consent_comment                                 = subject_demographic_consent_comment,
    dod                                                         = "DOD",
    time_died                                                   = "timeDied",
    cause_of_death                                              = "CauseOfDeath",
    where_died                                                  = "whereDied",
    autopsy                                                     = "Autopsy",
    autopsy_letter_date_sent                                    = "AutopsyLetterDateSent",
    demographic_procedure_agree_body_donation                   = subject_demographic_procedure_agree_body_donation,
    path_id                                                     = "PATHID",
    non_adc_autopsy                                             = private_pay,
    death_autopsy_notes                                         = src.patient_type_notes,
    patient_type                                                = src.patient_type,
    patient_type_notes                                          = src.patient_type_notes,
    mortuary_plans                                              = src.mortuary_plans
    
FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id;

UPDATE adrc.tbl_recruitment AS src
SET
    exclude_all_protocols                   = "ExcludeAll",
    exclude_all_date                        = recruitment_excluded_all_protocols_date,
    exclude_all_reason                      = recruitment_excluded_all_protocols_reason
FROM transfer.tbl_recruitment AS A
WHERE src.subject_id = A.subject_rec_id;

SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));