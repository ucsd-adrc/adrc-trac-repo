ALTER TABLE adrc.tbl_subject
ADD COLUMN migtest_lp_spinal_injury VARCHAR(255),
ADD COLUMN migtest_lp_spinal_injury_note VARCHAR(255),
ADD COLUMN migtest_lp_spinal_fusion VARCHAR(255),
ADD COLUMN migtest_lp_spinal_fusion_note VARCHAR(255),
ADD COLUMN migtest_lp_spinal_stenosis VARCHAR(255),
ADD COLUMN migtest_lp_scoliosis VARCHAR(255),
ADD COLUMN migtest_lp_bmi VARCHAR(255),
ADD COLUMN migtest_mri_last_updated DATE,
ADD COLUMN migtest_lp_last_updated DATE,
ADD COLUMN migtest_pet_last_updated DATE;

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
        WHEN (NEW.migtest_mri_contraindicat_pacemaker = 'Yes'
        OR NEW.migtest_mri_contraindicat_metalhead = 'Yes'
        OR NEW.migtest_mri_contraindicat_metaleyes = 'Yes') THEN 'Yes'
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
            NEW.migtest_lp_allergy_lla = 'No' AND
            NEW.migtest_lp_spinal_injury = 'No' AND
            NEW.migtest_lp_spinal_fusion = 'No' AND
            NEW.migtest_lp_spinal_stenosis = 'No' AND
            NEW.migtest_lp_scoliosis = 'No' AND
            NEW.migtest_lp_bmi = 'No') THEN 'No'
        WHEN (NEW.migtest_lp_med_conflcit_clot = 'Yes') THEN 'Yes'
        ELSE 'Maybe'
    END;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER migtest_tgr_set_lp_con
BEFORE INSERT OR UPDATE OF
migtest_lp_head_injuries,
migtest_lp_med_conflcit_clot,
migtest_lp_disease_conflcit_clot,
migtest_lp_neurological_problems,
migtest_lp_allergy_lla,
migtest_lp_spinal_injury,
migtest_lp_spinal_fusion,
migtest_lp_spinal_stenosis,
migtest_lp_scoliosis,
migtest_lp_bmi ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.migtest_fn_set_lp_con();

CREATE OR REPLACE FUNCTION adrc.migtest_fn_concat_mri_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.migtest_mri_last_updated = CURRENT_DATE;
    NEW.demographic_procedure_agree_consent_imaging_note =
    'LAST_UPDATED: ' || NEW.migtest_mri_last_updated || ', PACEMAKER: ' || COALESCE(NEW.migtest_mri_contraindicat_pacemaker,'NULL') || ', PACEMAKER_NOTE: ' || COALESCE(NEW.migtest_mri_contraindicat_pacemaker_note, 'NULL') ||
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
			', HEARING_AID_OR_DENT: ' || COALESCE(NEW.migtest_mri_hear_aids_dentures, 'NULL') || ', migtest_MRI_NOTES: ' || COALESCE(NEW.migtest_mri_notes, 'NULL');
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.migtest_fn_concat_lp_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.migtest_lp_last_updated = CURRENT_DATE;
    NEW.demographic_procedure_agree_consent_lumbar_puncture_note =
    'LAST_UPDATED: ' || NEW.migtest_lp_last_updated || ', RCNT_HEAD_INJURY: ' || COALESCE(NEW.migtest_lp_head_injuries, 'NULL') ||
			', MEDS_INFR_BLOOD_CLOT: ' || COALESCE(NEW.migtest_lp_med_conflcit_clot, 'NULL') ||
			', RHIST_DIS_INFR_CLOT: ' || COALESCE(NEW.migtest_lp_disease_conflcit_clot, 'NULL') ||
			', NEURO_PROBLEMS: ' || COALESCE(NEW.migtest_lp_neurological_problems, 'NULL') ||
			', RALLERGY_LATEX: ' || COALESCE(NEW.migtest_lp_allergy_lla, 'NULL') ||
            ', SPINAL_INJURY: ' || COALESCE(NEW.migtest_lp_spinal_injury, 'NULL') ||
            ', SPINAL_INJURY_NOTE: ' || COALESCE(NEW.migtest_lp_spinal_injury_note, 'NULL') ||
            ', SPINAL_FUSION: ' || COALESCE(NEW.migtest_lp_spinal_fusion, 'NULL') ||
            ', SPINAL_FUSION_NOTE: ' || COALESCE(NEW.migtest_lp_spinal_fusion_note, 'NULL') ||
            ', SPINAL_STENOSIS: ' || COALESCE(NEW.migtest_lp_spinal_stenosis, 'NULL') ||
            ', SCOLIOSIS: ' || COALESCE(NEW.migtest_lp_scoliosis, 'NULL') ||
            ', BMI: ' || COALESCE(NEW.migtest_lp_bmi, 'NULL') ||
            ', migtest_LP_NOTES: ' || COALESCE(NEW.migtest_lp_notes, 'NULL');
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.migtest_fn_concat_pet_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.migtest_pet_last_updated = CURRENT_DATE;
    NEW.demographic_procedure_agree_consent_pet_note =
    'LAST_UPDATED: ' || NEW.migtest_pet_last_updated ||
    ', RADIATION_THERAPY: ' || COALESCE(NEW.migtest_pet_hist_rad_therapy, 'NULL') ||
    ', RECENT_PET: ' || COALESCE(NEW.migtest_pet_recent_pet_scan, 'NULL') ||
    ', LAST_PET: ' || COALESCE(NEW.migtest_pet_date_last_pet, 'NULL') ||
    ', migtest_PET_NOTES: ' || COALESCE(NEW.migtest_pet_notes, 'NULL');
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER migtest_tgr_concat_lp_fields
BEFORE INSERT OR UPDATE OF migtest_lp_head_injuries, migtest_lp_med_conflcit_clot, migtest_lp_disease_conflcit_clot,
migtest_lp_neurological_problems,
migtest_lp_allergy_lla,
migtest_lp_spinal_injury,
migtest_lp_spinal_injury_note,
migtest_lp_spinal_fusion,
migtest_lp_spinal_fusion_note,
migtest_lp_spinal_stenosis,
migtest_lp_scoliosis,
migtest_lp_bmi,
migtest_lp_notes ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.migtest_fn_concat_lp_fields();
