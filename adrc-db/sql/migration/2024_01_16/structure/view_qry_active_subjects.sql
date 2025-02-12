CREATE OR REPLACE VIEW adrc.qry_active_subjects AS
SELECT
    adrc.tbl_subject.id,
    adrc.tbl_subject.regtry_id,
    adrc.tbl_subject.last_dx,
    adrc.tbl_subject.last_drs,
    adrc.tbl_subject.cdrglob,
    adrc.tbl_subject.demographic_sex_at_birth,
    adrc.tbl_subject.dob,
    EXTRACT(MONTH FROM adrc.tbl_subject.dob) AS birthday_month,
    adrc.tbl_subject.demographic_hispanic,
    adrc.tbl_subject.demographic_language_testing,
    adrc.tbl_subject.demographic_language_1,
    adrc.tbl_subject.demographic_language_1_degree,
    adrc.tbl_subject.demographic_language_2,
    adrc.tbl_subject.demographic_language_2_degree,
    adrc.tbl_subject.lst_mms,
    adrc.tbl_subject.lst_moca,
    adrc.tbl_subject.status_of_registry_protocol,
    adrc.tbl_subject.demographic_agree_outside_contact,
    adrc.tbl_subject.demographic_procedure_consent_autopsy,
    adrc.tbl_subject.demographic_procedure_consent_autopsy_chord,
    adrc.tbl_subject.demographic_procedure_consent_autopsy_eyes,
    adrc.tbl_subject.demographic_procedure_agree_consent_amyloid_imaging,
    adrc.tbl_subject.demographic_procedure_agree_consent_amyloid_imaging_con,
    adrc.tbl_subject.demographic_procedure_agree_consent_amyloid_imaging_comm,
    adrc.tbl_subject.demographic_procedure_agree_consent_pet_note,
    adrc.tbl_subject.demographic_procedure_agree_lumbar_puncture,
    adrc.tbl_subject.demographic_procedure_agree_lumbar_puncture_comment,
    adrc.tbl_subject.demographic_procedure_agree_consent_lumbar_puncture_note,
    adrc.tbl_subject.demographic_procedure_agree_lumbar_puncture_signed,
    adrc.tbl_subject.demographic_procedure_agree_lumbar_puncture_con,
    adrc.tbl_subject.demographic_procedure_agree_lumbar_puncture_date,
    adrc.tbl_subject.demographic_procedure_agree_consent_imaging,
    adrc.tbl_subject.demographic_procedure_agree_consent_imaging_comment,
    adrc.tbl_subject.demographic_procedure_agree_consent_imaging_note,
    adrc.tbl_subject.demographic_procedure_agree_consent_imaging_signed,
    adrc.tbl_subject.demographic_procedure_agree_consent_imaging_con,
    adrc.tbl_subject.demographic_procedure_agree_consent_imaging_date,
    adrc.tbl_subject.demographic_procedure_agree_consent_saliva,
    adrc.tbl_subject.demographic_procedure_agree_consent_saliva_con,
    adrc.tbl_subject.demographic_procedure_agree_consent_skin_punch,
    adrc.tbl_subject.pet_status,
    adrc.tbl_subject.pet_protocol_title,
    adrc.tbl_subject.pet_date_scanned,
    adrc.tbl_subject.mri_status,
    adrc.tbl_subject.mri_protocol_title,
    adrc.tbl_subject.mri_date_scanned,
    adrc.tbl_subject.lp_status,
    adrc.tbl_subject.lp_protocol_title,
    adrc.tbl_subject.lp_date_extracted,
    adrc.qry_first_visit.exam AS first_visit_date,
    adrc.qry_last_visit.exam AS last_visit_date,
    adrc.tbl_subject.demographic_access_to_transportation,
    adrc.tbl_subject.demographic_agree_transportation_info,
    adrc.qry_transportation_provided.visit_transportation_provided,
    adrc.tbl_subject.recruitment_referral_source,
    adrc.tbl_subject.facilitating_program_id,
    adrc.tbl_subject.contact_dx,
    adrc.tbl_subject.subject_status_description
FROM adrc.tbl_subject
LEFT JOIN adrc.qry_subject_referred_complete
    ON adrc.tbl_subject.id = adrc.qry_subject_referred_complete.subject_id
LEFT JOIN adrc.qry_subject_lab_lp_last
    ON adrc.tbl_subject.id = adrc.qry_subject_lab_lp_last.subject_id
LEFT JOIN adrc.qry_subject_lab_mri_last
    ON adrc.tbl_subject.id = adrc.qry_subject_lab_mri_last.subject_id
LEFT JOIN adrc.qry_subject_lab_pet_last
    ON adrc.tbl_subject.id = adrc.qry_subject_lab_pet_last.subject_id
LEFT JOIN adrc.qry_first_visit
    ON adrc.qry_first_visit.subject_id = adrc.tbl_subject.id
LEFT JOIN adrc.tbl_recruitment
    ON adrc.tbl_recruitment.subject_id = adrc.tbl_subject.id
LEFT JOIN adrc.qry_last_visit
    ON adrc.qry_last_visit.subject_id = adrc.tbl_subject.id
LEFT JOIN adrc.qry_transportation_provided
    ON adrc.qry_transportation_provided.subject_id = adrc.tbl_subject.id
WHERE adrc.tbl_subject.subject_status = 'Active';
