ALTER TABLE adrc.tbl_subject
DROP COLUMN demographic_study_partner_adrc_long_id,
ADD COLUMN sympathy_card_sent DATE;

DROP TRIGGER tgr_set_imaging_con ON adrc.tbl_subject;
CREATE TRIGGER tgr_set_imaging_con
BEFORE UPDATE OF mri_contraindicat_pacemaker, mri_contraindicat_metalhead, mri_contraindicat_metaleyes,
mri_contraindicat_metaldevice, mri_metal_dental, mri_bone_joint_surg, mri_weight_req,
mri_claustrophobia, mri_med_prob_laying, mri_iud, mri_surgey_vessels, mri_metal_body,
mri_unremove_pierce, mri_cerebrospinal_shunt, mri_tattoo_dyes, mri_prev_surgery, mri_medcon_mri,
mri_transdermal_patch, mri_hear_aids_dentures ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_set_imaging_con();

DROP TRIGGER tgr_set_lp_con ON adrc.tbl_subject;
CREATE TRIGGER tgr_set_lp_con
BEFORE UPDATE OF lp_head_injuries, lp_med_conflcit_clot, lp_disease_conflcit_clot,
lp_neurological_problems, lp_allergy_lla ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_set_lp_con();

DROP TRIGGER tgr_set_pet_con ON adrc.tbl_subject;
CREATE TRIGGER tgr_set_pet_con
BEFORE UPDATE OF pet_hist_rad_therapy, pet_recent_pet_scan ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_set_pet_con();
