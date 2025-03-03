CREATE OR REPLACE VIEW adrc.qry_active_subjects AS
SELECT
    a.id,
    a.adrc_long_id,
    a.last_dx,
    a.lst_drs,
    -- a.cdrglob, -- tbl_visits.cdr_glob
    a.demographic_sex_at_birth,
    a.dob,
    EXTRACT(MONTH FROM a.dob) AS birthday_month,
    a.hispanic,
    a.demographic_language_testing,
    a.demographic_language_1,
    a.demographic_language_1_degree,
    a.demographic_language_2,
    a.demographic_language_2_degree,
    a.lst_mms,
    a.lst_moca,
    a.subject_status,
    a.demographic_agree_outside_contact,
    a.demographic_procedure_consent_autopsy,
    a.demographic_procedure_consent_autopsy_chord,
    a.demographic_procedure_consent_autopsy_eyes,
    a.demographic_procedure_agree_consent_pet_imaging,
    a.demographic_procedure_agree_consent_pet_imaging_con,
    a.demographic_procedure_agree_consent_pet_imaging_comm,
    a.demographic_procedure_agree_consent_pet_note,
    a.demographic_procedure_agree_lumbar_puncture,
    a.demographic_procedure_agree_lumbar_puncture_comment,
    a.demographic_procedure_agree_consent_lumbar_puncture_note,
    a.demographic_procedure_agree_lumbar_puncture_signed,
    a.demographic_procedure_agree_lumbar_puncture_con,
    a.demographic_procedure_agree_lumbar_puncture_date,
    a.demographic_procedure_agree_consent_imaging,
    a.demographic_procedure_agree_consent_imaging_comment,
    a.demographic_procedure_agree_consent_imaging_note,
    a.demographic_procedure_agree_consent_imaging_signed,
    a.demographic_procedure_agree_consent_imaging_con,
    a.demographic_procedure_agree_consent_imaging_date,
    a.demographic_procedure_agree_consent_saliva,
    a.demographic_procedure_agree_consent_saliva_con,
    a.demographic_procedure_agree_consent_skin_punch,
    -- a.pet_status,
    -- a.pet_protocol_title,
    -- a.pet_date_scanned,
    -- a.mri_status,                        -- qry_subject_lab_mri_last
    -- a.mri_protocol_title,                -- qry_subject_lab_mri_last
    -- a.scanned_date AS mri_date_scanned,  -- qry_subject_lab_mri_last
    -- a.lp_status,                         -- qry_subject_lab_lp_last
    -- a.lp_protocol_title,                 -- qry_subject_lab_lp_last
    -- a.lp_date_extracted,                 -- qry_subject_lab_lp_last
    f.exam_date AS first_visit_date,
    i.exam_date AS last_visit_date,
    a.demographic_access_to_transportation,
    a.demographic_agree_to_release_address_to_driver,
    j.visit_transportation_provided,
    g.referral_source_combo,
    g.facilitating_program_combo,
    h.contact_dx,
    a.subject_status_description
FROM adrc.qry_protocol_reg_status AS a
LEFT JOIN adrc.qry_subject_referred_complete AS b
    ON a.id = b.subject_id
LEFT JOIN adrc.qry_subject_lab_lp_last AS c
    ON a.id = c.subject_id
LEFT JOIN adrc.qry_subject_lab_mri_last AS d
    ON a.id = d.subject_id
-- LEFT JOIN adrc.qry_subject_lab_pet_last AS e
--     ON a.id = e.subject_id
LEFT JOIN adrc.qry_first_visit AS f
    ON f.id = a.id
LEFT JOIN adrc.tbl_recruitment AS g
    ON g.subject_id = a.id
LEFT JOIN adrc.tbl_subject_screen AS h
    ON h.subject_id = a.id
LEFT JOIN adrc.qry_last_visit AS i
    ON i.subject_id = a.id
LEFT JOIN adrc.qry_transportation_provided AS j
    ON j.subject_id = a.id
WHERE a.subject_status = 'ENROLLED/CONSENTED';
