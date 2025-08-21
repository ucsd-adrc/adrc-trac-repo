ALTER TABLE adrc.tbl_subject
ADD COLUMN migtest_mri_contraindicat_pacemaker VARCHAR(255),
ADD COLUMN migtest_mri_contraindicat_pacemaker_note VARCHAR(255),
ADD COLUMN migtest_mri_contraindicat_metalhead VARCHAR(255),
ADD COLUMN migtest_mri_contraindicat_metalhead_note VARCHAR(255),
ADD COLUMN migtest_mri_contraindicat_metaleyes VARCHAR(255),
ADD COLUMN migtest_mri_contraindicat_metaldevice VARCHAR(255),
ADD COLUMN migtest_mri_contraindicat_metaldevice_note VARCHAR(255),
ADD COLUMN migtest_mri_metal_dental VARCHAR(255),
ADD COLUMN migtest_mri_bone_joint_surg VARCHAR(255),
ADD COLUMN migtest_mri_weight_req VARCHAR(255),
ADD COLUMN migtest_mri_pregnant VARCHAR(255),
ADD COLUMN migtest_mri_claustrophobia VARCHAR(255),
ADD COLUMN migtest_mri_med_prob_laying VARCHAR(255),
ADD COLUMN migtest_mri_yes_laying_pain VARCHAR(255),
ADD COLUMN migtest_mri_iud VARCHAR(255),
ADD COLUMN migtest_mri_surgey_vessels VARCHAR(255),
ADD COLUMN migtest_mri_yes_surgery_vessels VARCHAR(255),
ADD COLUMN migtest_mri_metal_body VARCHAR(255),
ADD COLUMN migtest_mri_yes_metal_body VARCHAR(255),
ADD COLUMN migtest_mri_unremove_pierce VARCHAR(255),
ADD COLUMN migtest_mri_yes_unremove_pierce VARCHAR(255),
ADD COLUMN migtest_mri_cerebrospinal_shunt VARCHAR(255),
ADD COLUMN migtest_mri_tattoo_dyes VARCHAR(255),
ADD COLUMN migtest_mri_yes_tats_dyes VARCHAR(255),
ADD COLUMN migtest_mri_prev_surgery VARCHAR(255),
ADD COLUMN migtest_mri_surgery_date VARCHAR(255),
ADD COLUMN migtest_mri_surgery_details VARCHAR(255),
ADD COLUMN migtest_mri_medcon_mri VARCHAR(255),
ADD COLUMN migtest_mri_yes_medcon_mri VARCHAR(255),
ADD COLUMN migtest_mri_asthma_allergies VARCHAR(255),
ADD COLUMN migtest_mri_yes_asthma_allergies VARCHAR(255),
ADD COLUMN migtest_mri_transdermal_patch VARCHAR(255),
ADD COLUMN migtest_mri_yes_trans_patch VARCHAR(255),
ADD COLUMN migtest_mri_hear_aids_dentures VARCHAR(255),
ADD COLUMN migtest_mri_notes TEXT,
ADD COLUMN migtest_lp_head_injuries VARCHAR(255),
ADD COLUMN migtest_lp_med_conflcit_clot VARCHAR(255),
ADD COLUMN migtest_lp_disease_conflcit_clot VARCHAR(255),
ADD COLUMN migtest_lp_neurological_problems VARCHAR(255),
ADD COLUMN migtest_lp_allergy_lla VARCHAR(255),
ADD COLUMN migtest_lp_notes TEXT,
ADD COLUMN migtest_pet_hist_rad_therapy VARCHAR(255),
ADD COLUMN migtest_pet_recent_pet_scan VARCHAR(255),
ADD COLUMN migtest_pet_date_last_pet VARCHAR(255),
ADD COLUMN migtest_pet_notes TEXT;

CREATE OR REPLACE FUNCTION adrc.migtest_fn_set_imaging_con()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_imaging_con =
    CASE
        WHEN (
            NEW.migtest_mri_contraindicat_pacemaker = 'No' AND
            NEW.migtest_mri_contraindicat_metalhead = 'No' AND
            NEW.migtest_mri_contraindicat_metaleyes = 'No' AND
            NEW.migtest_mri_contraindicat_metaldevice = 'No' AND
            NEW.migtest_mri_metal_dental = 'No' AND
            NEW.migtest_mri_bone_joint_surg = 'No' AND
            NEW.migtest_mri_weight_req = 'No' AND
            NEW.migtest_mri_claustrophobia = 'No' AND
            NEW.migtest_mri_med_prob_laying = 'No' AND
            NEW.migtest_mri_iud = 'No' AND
            NEW.migtest_mri_surgey_vessels = 'No' AND
            NEW.migtest_mri_metal_body = 'No' AND
            NEW.migtest_mri_unremove_pierce = 'No' AND
            NEW.migtest_mri_cerebrospinal_shunt = 'No' AND
            NEW.migtest_mri_tattoo_dyes = 'No' AND
            NEW.migtest_mri_prev_surgery = 'No' AND
            NEW.migtest_mri_medcon_mri = 'No' AND
            NEW.migtest_mri_transdermal_patch = 'No' AND
            NEW.migtest_mri_hear_aids_dentures = 'No') THEN 'No'
        WHEN (NEW.migtest_mri_contraindicat_pacemaker = 'Yes' OR NEW.migtest_mri_contraindicat_metaleyes = 'Yes') THEN 'Yes'
        ELSE 'Maybe'
    END;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.migtest_fn_set_lp_con()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_lumbar_puncture_con :=
    CASE
        WHEN (
            NEW.migtest_lp_head_injuries = 'No' AND
            NEW.migtest_lp_med_conflcit_clot = 'No' AND
            NEW.migtest_lp_disease_conflcit_clot = 'No' AND
            NEW.migtest_lp_neurological_problems = 'No' AND
            NEW.migtest_lp_allergy_lla = 'No') THEN 'No'
        WHEN (NEW.migtest_lp_med_conflcit_clot = 'Yes') THEN 'Yes'
        ELSE 'Maybe'
    END;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.migtest_fn_set_pet_con()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_pet_imaging_con :=
    CASE
        WHEN (NEW.migtest_pet_hist_rad_therapy = 'No' AND NEW.migtest_pet_recent_pet_scan = 'No') THEN 'No'
        ELSE 'Maybe'
    END;
    RETURN NEW;
END;
$$;

CREATE TRIGGER migtest_tgr_set_imaging_con
BEFORE INSERT OR UPDATE OF migtest_mri_contraindicat_pacemaker, migtest_mri_contraindicat_metalhead, migtest_mri_contraindicat_metaleyes,
migtest_mri_contraindicat_metaldevice, migtest_mri_metal_dental, migtest_mri_bone_joint_surg, migtest_mri_weight_req,
migtest_mri_claustrophobia, migtest_mri_med_prob_laying, migtest_mri_iud, migtest_mri_surgey_vessels, migtest_mri_metal_body,
migtest_mri_unremove_pierce, migtest_mri_cerebrospinal_shunt, migtest_mri_tattoo_dyes, migtest_mri_prev_surgery, migtest_mri_medcon_mri,
migtest_mri_transdermal_patch, migtest_mri_hear_aids_dentures ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.migtest_fn_set_imaging_con();

CREATE TRIGGER migtest_tgr_set_lp_con
BEFORE INSERT OR UPDATE OF migtest_lp_head_injuries, migtest_lp_med_conflcit_clot, migtest_lp_disease_conflcit_clot,
migtest_lp_neurological_problems, migtest_lp_allergy_lla ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.migtest_fn_set_lp_con();

CREATE TRIGGER migtest_tgr_set_pet_con
BEFORE INSERT OR UPDATE OF migtest_pet_hist_rad_therapy, migtest_pet_recent_pet_scan ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.migtest_fn_set_pet_con();

CREATE OR REPLACE FUNCTION adrc.migtest_fn_concat_mri_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_imaging_note =
    'UPD | ' || 'PACEMAKER: ' || COALESCE(NEW.migtest_mri_contraindicat_pacemaker,'NULL') || ', PACEMAKER_NOTE: ' || COALESCE(NEW.migtest_mri_contraindicat_pacemaker_note, 'NULL') ||
			', METAL_HEAD: ' || COALESCE(NEW.migtest_mri_contraindicat_metalhead, 'NULL') || ', METAL_HEAD_NOTE: ' || COALESCE(NEW.migtest_mri_contraindicat_metalhead_note, 'NULL') ||
			', METAL_EYES: ' || COALESCE(NEW.migtest_mri_contraindicat_metaleyes, 'NULL') ||
			', IMPED_METAL_DEV: ' || COALESCE(NEW.migtest_mri_contraindicat_metaldevice, 'NULL') || ', IMPED_METAL_DEV_NOTE: ' || COALESCE(NEW.migtest_mri_contraindicat_metaldevice_note, 'NULL') ||
			', DENTAL_IMPL_METAL: ' || COALESCE(NEW.migtest_mri_metal_dental, 'NULL') ||
			', SURGY_BONE: ' || COALESCE(NEW.migtest_mri_bone_joint_surg, 'NULL') ||
			', WEIGH_GT_300: ' || COALESCE(NEW.migtest_mri_weight_req, 'NULL') || ', PREGNANT: ' || COALESCE(NEW.migtest_mri_pregnant, 'NULL') ||
			', PCLAUSTROPHOBIA: ' || COALESCE(NEW.migtest_mri_claustrophobia, 'NULL') ||
			', MED_PROB_FLAT_ON_BCK: ' || COALESCE(NEW.migtest_mri_med_prob_laying, 'NULL') || ', MED_PROB_FLAT_ON_BCK_NOTE: ' || COALESCE(NEW.migtest_mri_yes_laying_pain, 'NULL') ||
			', IUD: ' || COALESCE(NEW.migtest_mri_iud, 'NULL') ||
			', VESSELS_DEVICES: ' || COALESCE(NEW.migtest_mri_surgey_vessels, 'NULL') || ', VESSELS_DEVICES_NOTE: ' || COALESCE(NEW.migtest_mri_yes_surgery_vessels, 'NULL') ||
			', METAL_ON_BODY: ' || COALESCE(NEW.migtest_mri_metal_body, 'NULL') || ', METAL_ON_BODY_NOTE: ' || COALESCE(NEW.migtest_mri_yes_metal_body, 'NULL') ||
			', PIERCING: ' || COALESCE(NEW.migtest_mri_unremove_pierce, 'NULL') || ', PIERCING_NOTE: ' || COALESCE(NEW.migtest_mri_yes_unremove_pierce, 'NULL') ||
			', CSF_SHUNT: ' || COALESCE(NEW.migtest_mri_cerebrospinal_shunt, 'NULL') ||
			', TATTOO: ' || COALESCE(NEW.migtest_mri_tattoo_dyes, 'NULL') || ', TATTOO_NOTE: ' || COALESCE(NEW.migtest_mri_yes_tats_dyes, 'NULL') ||
			', PREV_SURGERY: ' || COALESCE(NEW.migtest_mri_prev_surgery, 'NULL') || ', PREV_SURGERY_DATE: ' || COALESCE(NEW.migtest_mri_surgery_date, 'NULL') ||
			', PREV_SURGERY_DETAILS: ' || COALESCE(NEW.migtest_mri_surgery_details, 'NULL') ||
			', COND_PREV_MRI: ' || COALESCE(NEW.migtest_mri_medcon_mri, 'NULL') || ', COND_PREV_MRI_NOTE: ' || COALESCE(NEW.migtest_mri_yes_medcon_mri, 'NULL') ||
			', ASTHMA_ALLERGY: ' || COALESCE(NEW.migtest_mri_asthma_allergies, 'NULL') ||
			', MED_ALLERGY: ' || COALESCE(NEW.migtest_mri_yes_asthma_allergies, 'NULL') ||
			', TRANS_MED_PATCH: ' || COALESCE(NEW.migtest_mri_transdermal_patch, 'NULL') || ', TRANS_MED_PATCH_NOTE: ' || COALESCE(NEW.migtest_mri_yes_trans_patch, 'NULL') ||
			', HEARING_AID_OR_DENT: ' || COALESCE(NEW.migtest_mri_hear_aids_dentures, 'NULL') || ', migtest_MRI_NOTES: ' || COALESCE(NEW.migtest_mri_notes, 'NULL') ||
			' | ENDUPD ';
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.migtest_fn_concat_lp_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_lumbar_puncture_note =
    'UPD | ' || 'RCNT_HEAD_INJURY: ' || COALESCE(NEW.migtest_lp_head_injuries, 'NULL') ||
			', MEDS_INFR_BLOOD_CLOT: ' || COALESCE(NEW.migtest_lp_med_conflcit_clot, 'NULL') ||
			', RHIST_DIS_INFR_CLOT: ' || COALESCE(NEW.migtest_lp_disease_conflcit_clot, 'NULL') ||
			', NEURO_PROBLEMS: ' || COALESCE(NEW.migtest_lp_neurological_problems, 'NULL') ||
			', RALLERGY_LATEX: ' || COALESCE(NEW.migtest_lp_allergy_lla, 'NULL') ||
            ', migtest_LP_NOTES: ' || COALESCE(NEW.migtest_lp_notes, 'NULL') ||
			' | ENDUPD ';
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.migtest_fn_concat_pet_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_pet_note =
    'UPD | ' || 'RADIATION_THERAPY: ' || COALESCE(NEW.migtest_pet_hist_rad_therapy, 'NULL') ||
			', RECENT_PET: ' || COALESCE(NEW.migtest_pet_recent_pet_scan, 'NULL') ||
            ', LAST_PET: ' || COALESCE(NEW.migtest_pet_date_last_pet, 'NULL') ||
            ', migtest_PET_NOTES: ' || COALESCE(NEW.migtest_pet_notes, 'NULL') ||
			' | ENDUPD ';
    RETURN NEW;
END;
$$;

CREATE TRIGGER migtest_tgr_concat_mri_fields
BEFORE INSERT OR UPDATE OF migtest_mri_contraindicat_pacemaker, migtest_mri_contraindicat_pacemaker_note, migtest_mri_contraindicat_metalhead,
migtest_mri_contraindicat_metalhead_note,
migtest_mri_contraindicat_metaleyes,
migtest_mri_contraindicat_metaldevice,
migtest_mri_contraindicat_metaldevice_note,
migtest_mri_metal_dental,
migtest_mri_bone_joint_surg,
migtest_mri_weight_req,
migtest_mri_pregnant,
migtest_mri_claustrophobia,
migtest_mri_med_prob_laying,
migtest_mri_yes_laying_pain,
migtest_mri_iud,
migtest_mri_surgey_vessels,
migtest_mri_yes_surgery_vessels,
migtest_mri_metal_body,
migtest_mri_yes_metal_body,
migtest_mri_unremove_pierce,
migtest_mri_yes_unremove_pierce,
migtest_mri_cerebrospinal_shunt,
migtest_mri_tattoo_dyes,
migtest_mri_yes_tats_dyes,
migtest_mri_prev_surgery,
migtest_mri_surgery_date,
migtest_mri_surgery_details, migtest_mri_medcon_mri, migtest_mri_yes_medcon_mri, migtest_mri_asthma_allergies, migtest_mri_yes_asthma_allergies,
migtest_mri_transdermal_patch, migtest_mri_yes_trans_patch, migtest_mri_hear_aids_dentures, migtest_mri_notes ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.migtest_fn_concat_mri_fields();

CREATE TRIGGER migtest_tgr_concat_lp_fields
BEFORE INSERT OR UPDATE OF migtest_lp_head_injuries, migtest_lp_med_conflcit_clot, migtest_lp_disease_conflcit_clot,
migtest_lp_neurological_problems, migtest_lp_allergy_lla, migtest_lp_notes ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.migtest_fn_concat_lp_fields();

CREATE TRIGGER migtest_tgr_concat_pet_fields
BEFORE INSERT OR UPDATE OF migtest_pet_hist_rad_therapy, migtest_pet_recent_pet_scan,
migtest_pet_date_last_pet, migtest_pet_notes ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.migtest_fn_concat_pet_fields();
