-- ===========================================================================
-- Test MRI consent trigger and consent notes
-- Additional test for when mri_contraindicat_metalhead == 'Yes'
-- Expect: demographic_procedure_agree_consent_imaging_con: 'Yes'
UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'Yes',
    migtest_mri_contraindicat_metaleyes = 'No',
    migtest_mri_contraindicat_metaldevice = 'No',
    migtest_mri_metal_dental = 'No',
    migtest_mri_bone_joint_surg = 'No',
    migtest_mri_weight_req = 'No',
    migtest_mri_claustrophobia = 'No',
    migtest_mri_med_prob_laying = 'No',
    migtest_mri_iud = 'No',
    migtest_mri_surgey_vessels = 'No',
    migtest_mri_metal_body = 'No',
    migtest_mri_unremove_pierce = 'No',
    migtest_mri_cerebrospinal_shunt = 'No',
    migtest_mri_tattoo_dyes = 'No',
    migtest_mri_prev_surgery = 'No',
    migtest_mri_medcon_mri = 'No',
    migtest_mri_transdermal_patch = 'No',
    migtest_mri_hear_aids_dentures = 'No'
WHERE
    id = 34;
-- ===========================================================================
-- Test LP consent trigger and consent notes

-- Expect: demographic_procedure_agree_lumbar_puncture_con: 'No'
UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_scoliosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 22;


-- Expect: demographic_procedure_agree_lumbar_puncture_con: 'Yes'
UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'Yes',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No'
WHERE
    id = 23;

-- Expect: demographic_procedure_agree_lumbar_puncture_con: 'Maybe'
UPDATE adrc.tbl_subject
SET
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_scoliosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 24;


UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_scoliosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 25;


UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_scoliosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 26;


UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_scoliosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 27;


UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_scoliosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 28;

UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_scoliosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 29;

UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_scoliosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 30;

UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_scoliosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 31;

UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_bmi = 'No'
WHERE
    id = 32;

UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No',
    migtest_lp_spinal_injury = 'No',
    migtest_lp_spinal_fusion = 'No',
    migtest_lp_spinal_stenosis = 'No',
    migtest_lp_scoliosis = 'No'
WHERE
    id = 33;
