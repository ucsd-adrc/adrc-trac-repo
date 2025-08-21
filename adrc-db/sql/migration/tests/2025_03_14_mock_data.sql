-- ===========================================================================
-- Test MRI consent trigger and consent notes

-- Expect: demographic_procedure_agree_consent_imaging_con: 'No'
UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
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
    id = 1;

-- Expect: demographic_procedure_agree_consent_imaging_con: 'Yes'
UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'Yes',
    migtest_mri_contraindicat_metalhead = 'No',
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
    id = 2;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'Yes',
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
    id = 3;

-- Expect: demographic_procedure_agree_consent_imaging_con: 'Maybe'
UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_metalhead = 'No',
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
    id = 4;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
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
    id = 5;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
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
    id = 6;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'No',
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
    id = 7;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'No',
    migtest_mri_contraindicat_metaldevice = 'No',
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
    id = 8;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'No',
    migtest_mri_contraindicat_metaldevice = 'No',
    migtest_mri_metal_dental = 'No',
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
    id = 9;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'No',
    migtest_mri_contraindicat_metaldevice = 'No',
    migtest_mri_metal_dental = 'No',
    migtest_mri_bone_joint_surg = 'No',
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
    id = 10;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'No',
    migtest_mri_contraindicat_metaldevice = 'No',
    migtest_mri_metal_dental = 'No',
    migtest_mri_bone_joint_surg = 'No',
    migtest_mri_weight_req = 'No',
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
    id = 11;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'No',
    migtest_mri_contraindicat_metaldevice = 'No',
    migtest_mri_metal_dental = 'No',
    migtest_mri_bone_joint_surg = 'No',
    migtest_mri_weight_req = 'No',
    migtest_mri_claustrophobia = 'No',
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
    id = 12;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'No',
    migtest_mri_contraindicat_metaldevice = 'No',
    migtest_mri_metal_dental = 'No',
    migtest_mri_bone_joint_surg = 'No',
    migtest_mri_weight_req = 'No',
    migtest_mri_claustrophobia = 'No',
    migtest_mri_med_prob_laying = 'No',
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
    id = 13;


UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'No',
    migtest_mri_contraindicat_metaldevice = 'No',
    migtest_mri_metal_dental = 'No',
    migtest_mri_bone_joint_surg = 'No',
    migtest_mri_weight_req = 'No',
    migtest_mri_claustrophobia = 'No',
    migtest_mri_med_prob_laying = 'No',
    migtest_mri_iud = 'No',
    migtest_mri_metal_body = 'No',
    migtest_mri_unremove_pierce = 'No',
    migtest_mri_cerebrospinal_shunt = 'No',
    migtest_mri_tattoo_dyes = 'No',
    migtest_mri_prev_surgery = 'No',
    migtest_mri_medcon_mri = 'No',
    migtest_mri_transdermal_patch = 'No',
    migtest_mri_hear_aids_dentures = 'No'
WHERE
    id = 14;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
    migtest_mri_contraindicat_metaleyes = 'No',
    migtest_mri_contraindicat_metaldevice = 'No',
    migtest_mri_metal_dental = 'No',
    migtest_mri_bone_joint_surg = 'No',
    migtest_mri_weight_req = 'No',
    migtest_mri_claustrophobia = 'No',
    migtest_mri_med_prob_laying = 'No',
    migtest_mri_iud = 'No',
    migtest_mri_surgey_vessels = 'No',
    migtest_mri_unremove_pierce = 'No',
    migtest_mri_cerebrospinal_shunt = 'No',
    migtest_mri_tattoo_dyes = 'No',
    migtest_mri_prev_surgery = 'No',
    migtest_mri_medcon_mri = 'No',
    migtest_mri_transdermal_patch = 'No',
    migtest_mri_hear_aids_dentures = 'No'
WHERE
    id = 15;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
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
    migtest_mri_cerebrospinal_shunt = 'No',
    migtest_mri_tattoo_dyes = 'No',
    migtest_mri_prev_surgery = 'No',
    migtest_mri_medcon_mri = 'No',
    migtest_mri_transdermal_patch = 'No',
    migtest_mri_hear_aids_dentures = 'No'
WHERE
    id = 16;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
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
    migtest_mri_prev_surgery = 'No',
    migtest_mri_medcon_mri = 'No',
    migtest_mri_transdermal_patch = 'No',
    migtest_mri_hear_aids_dentures = 'No'
WHERE
    id = 17;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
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
    migtest_mri_medcon_mri = 'No',
    migtest_mri_transdermal_patch = 'No',
    migtest_mri_hear_aids_dentures = 'No'
WHERE
    id = 18;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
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
    migtest_mri_transdermal_patch = 'No',
    migtest_mri_hear_aids_dentures = 'No'
WHERE
    id = 19;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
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
    migtest_mri_hear_aids_dentures = 'No'
WHERE
    id = 20;

UPDATE adrc.tbl_subject
SET
    migtest_mri_contraindicat_pacemaker = 'No',
    migtest_mri_contraindicat_metalhead = 'No',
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
    migtest_mri_transdermal_patch = 'No'
WHERE
    id = 21;

-- ===========================================================================
-- Test LP consent trigger and consent notes

-- Expect: demographic_procedure_agree_lumbar_puncture_con: 'No'
UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No'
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
    migtest_lp_allergy_lla = 'No'
WHERE
    id = 24;


UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No'
WHERE
    id = 25;


UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No',
    migtest_lp_allergy_lla = 'No'
WHERE
    id = 26;


UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_allergy_lla = 'No'
WHERE
    id = 27;


UPDATE adrc.tbl_subject
SET
    migtest_lp_head_injuries = 'No',
    migtest_lp_med_conflcit_clot = 'No',
    migtest_lp_disease_conflcit_clot = 'No',
    migtest_lp_neurological_problems = 'No'
WHERE
    id = 28;

-- ===========================================================================
-- Test PET consent trigger and consent notes

-- Expect: demographic_procedure_agree_consent_pet_imaging_con: 'No'
UPDATE adrc.tbl_subject
SET
    migtest_pet_hist_rad_therapy = 'No',
    migtest_pet_recent_pet_scan = 'No'
WHERE
    id = 29;

-- Expect: demographic_procedure_agree_consent_pet_imaging_con: 'Maybe'
UPDATE adrc.tbl_subject
SET
    migtest_pet_recent_pet_scan = 'No'
WHERE
    id = 30;

UPDATE adrc.tbl_subject
SET
    migtest_pet_hist_rad_therapy = 'No'
WHERE
    id = 31;
