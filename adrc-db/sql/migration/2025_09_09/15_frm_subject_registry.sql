CREATE OR REPLACE TRIGGER tgr_agreements_last_updated_date_1
BEFORE INSERT ON adrc.tbl_subject
FOR EACH ROW
WHEN
(
    new.demographic_agree_outside_contact IS NOT NULL OR
    new.demographic_procedure_agree_experimental_medication IS NOT NULL OR
    new.demographic_procedure_consent_autopsy IS NOT NULL OR
    new.demographic_procedure_consent_autopsy_eyes IS NOT NULL OR
    new.demographic_procedure_consent_autopsy_chord IS NOT NULL OR
    new.demographic_procedure_agree_consent_imaging IS NOT NULL OR
    new.demographic_procedure_agree_lumbar_puncture IS NOT NULL OR
    new.demographic_procedure_agree_consent_pet_imaging IS NOT NULL OR
    new.demographic_procedure_agree_consent_saliva IS NOT NULL OR
    new.demographic_procedure_agree_consent_stool IS NOT NULL OR
    new.demographic_procedure_agree_consent_tcd_pwv IS NOT NULL
)
EXECUTE FUNCTION adrc.fn_set_agreements_last_updated_date();

CREATE OR REPLACE TRIGGER tgr_agreements_last_updated_date_2
BEFORE UPDATE OF demographic_agree_outside_contact,
demographic_procedure_agree_experimental_medication,
demographic_procedure_consent_autopsy,
demographic_procedure_consent_autopsy_eyes,
demographic_procedure_consent_autopsy_chord,
demographic_procedure_agree_consent_imaging,
demographic_procedure_agree_lumbar_puncture,
demographic_procedure_agree_consent_pet_imaging,
demographic_procedure_agree_consent_saliva,
demographic_procedure_agree_consent_stool,
demographic_procedure_agree_consent_tcd_pwv ON adrc.tbl_subject
FOR EACH ROW
WHEN
(
    old.demographic_agree_outside_contact IS DISTINCT FROM new.demographic_agree_outside_contact OR
    old.demographic_procedure_agree_experimental_medication IS DISTINCT FROM new.demographic_procedure_agree_experimental_medication OR
    old.demographic_procedure_consent_autopsy IS DISTINCT FROM new.demographic_procedure_consent_autopsy OR
    old.demographic_procedure_consent_autopsy_eyes IS DISTINCT FROM new.demographic_procedure_consent_autopsy_eyes OR
    old.demographic_procedure_consent_autopsy_chord IS DISTINCT FROM new.demographic_procedure_consent_autopsy_chord OR
    old.demographic_procedure_agree_consent_imaging IS DISTINCT FROM new.demographic_procedure_agree_consent_imaging OR
    old.demographic_procedure_agree_lumbar_puncture IS DISTINCT FROM new.demographic_procedure_agree_lumbar_puncture OR
    old.demographic_procedure_agree_consent_pet_imaging IS DISTINCT FROM new.demographic_procedure_agree_consent_pet_imaging OR
    old.demographic_procedure_agree_consent_saliva IS DISTINCT FROM new.demographic_procedure_agree_consent_saliva OR
    old.demographic_procedure_agree_consent_stool IS DISTINCT FROM new.demographic_procedure_agree_consent_stool OR
    old.demographic_procedure_agree_consent_tcd_pwv IS DISTINCT FROM new.demographic_procedure_agree_consent_tcd_pwv
)
EXECUTE FUNCTION adrc.fn_set_agreements_last_updated_date();

ALTER TABLE adrc.tbl_subject
ADD COLUMN mri_last_updated DATE,
ADD COLUMN lp_spinal_injury VARCHAR(255),
ADD COLUMN lp_yes_spinal_injury VARCHAR(255),
ADD COLUMN lp_spinal_fusion VARCHAR(255),
ADD COLUMN lp_yes_spinal_fusion VARCHAR(255),
ADD COLUMN lp_spinal_stenosis VARCHAR(255),
ADD COLUMN lp_scoliosis VARCHAR(255),
ADD COLUMN lp_bmi VARCHAR(255),
ADD COLUMN lp_last_updated DATE,
ADD COLUMN pet_last_updated DATE;

CREATE OR REPLACE FUNCTION adrc.fn_set_lp_last_updated_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.fn_set_lp_con()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_lumbar_puncture_con :=
    CASE
        WHEN (
            NEW.lp_head_injuries = 'No' AND
            NEW.lp_med_conflcit_clot = 'No' AND
            NEW.lp_disease_conflcit_clot = 'No' AND
            NEW.lp_neurological_problems = 'No' AND
            NEW.lp_allergy_lla = 'No' AND
            NEW.lp_spinal_injury = 'No' AND
            NEW.lp_spinal_fusion = 'No' AND
            NEW.lp_spinal_stenosis = 'No' AND
            NEW.lp_scoliosis = 'No' AND
            NEW.lp_bmi = 'NO') THEN 'No'
        WHEN (NEW.lp_med_conflcit_clot = 'Yes') THEN 'Yes'
        ELSE 'Maybe'
    END;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_set_lp_con
BEFORE UPDATE OF lp_head_injuries, lp_med_conflcit_clot, lp_disease_conflcit_clot,
lp_neurological_problems, lp_allergy_lla, lp_spinal_injury, lp_spinal_fusion, lp_spinal_stenosis, lp_scoliosis, lp_bmi ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_set_lp_con();

CREATE OR REPLACE FUNCTION adrc.fn_concat_mri_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.mri_last_updated = CURRENT_DATE; 
    NEW.demographic_procedure_agree_consent_imaging_note =
    'LAST_UPDATED: ' || NEW.mri_last_updated || ', PACEMAKER: ' || COALESCE(NEW.mri_contraindicat_pacemaker,'NULL') || ', PACEMAKER_NOTE: ' || COALESCE(NEW.mri_contraindicat_pacemaker_note, 'NULL') ||
			', METAL_HEAD: ' || COALESCE(NEW.mri_contraindicat_metalhead, 'NULL') || ', METAL_HEAD_NOTE: ' || COALESCE(NEW.mri_contraindicat_metalhead_note, 'NULL') ||
			', METAL_EYES: ' || COALESCE(NEW.mri_contraindicat_metaleyes, 'NULL') ||
			', IMPED_METAL_DEV: ' || COALESCE(NEW.mri_contraindicat_metaldevice, 'NULL') || ', IMPED_METAL_DEV_NOTE: ' || COALESCE(NEW.mri_contraindicat_metaldevice_note, 'NULL') ||
			', DENTAL_IMPL_METAL: ' || COALESCE(NEW.mri_metal_dental, 'NULL') ||
			', SURGY_BONE: ' || COALESCE(NEW.mri_bone_joint_surg, 'NULL') ||
			', WEIGH_GT_300: ' || COALESCE(NEW.mri_weight_req, 'NULL') || ', PREGNANT: ' || COALESCE(NEW.mri_pregnant, 'NULL') ||
			', PCLAUSTROPHOBIA: ' || COALESCE(NEW.mri_claustrophobia, 'NULL') ||
			', MED_PROB_FLAT_ON_BCK: ' || COALESCE(NEW.mri_med_prob_laying, 'NULL') || ', MED_PROB_FLAT_ON_BCK_NOTE: ' || COALESCE(NEW.mri_yes_laying_pain, 'NULL') ||
			', IUD: ' || COALESCE(NEW.mri_iud, 'NULL') ||
			', VESSELS_DEVICES: ' || COALESCE(NEW.mri_surgey_vessels, 'NULL') || ', VESSELS_DEVICES_NOTE: ' || COALESCE(NEW.mri_yes_surgery_vessels, 'NULL') ||
			', METAL_ON_BODY: ' || COALESCE(NEW.mri_metal_body, 'NULL') || ', METAL_ON_BODY_NOTE: ' || COALESCE(NEW.mri_yes_metal_body, 'NULL') ||
			', PIERCING: ' || COALESCE(NEW.mri_unremove_pierce, 'NULL') || ', PIERCING_NOTE: ' || COALESCE(NEW.mri_yes_unremove_pierce, 'NULL') ||
			', CSF_SHUNT: ' || COALESCE(NEW.mri_cerebrospinal_shunt, 'NULL') ||
			', TATTOO: ' || COALESCE(NEW.mri_tattoo_dyes, 'NULL') || ', TATTOO_NOTE: ' || COALESCE(NEW.mri_yes_tats_dyes, 'NULL') ||
			', PREV_SURGERY: ' || COALESCE(NEW.mri_prev_surgery, 'NULL') || ', PREV_SURGERY_DATE: ' || COALESCE(NEW.mri_surgery_date, 'NULL') ||
			', PREV_SURGERY_DETAILS: ' || COALESCE(NEW.mri_surgery_details, 'NULL') ||
			', COND_PREV_MRI: ' || COALESCE(NEW.mri_medcon_mri, 'NULL') || ', COND_PREV_MRI_NOTE: ' || COALESCE(NEW.mri_yes_medcon_mri, 'NULL') ||
			', ASTHMA_ALLERGY: ' || COALESCE(NEW.mri_asthma_allergies, 'NULL') ||
			', MED_ALLERGY: ' || COALESCE(NEW.mri_yes_asthma_allergies, 'NULL') ||
			', TRANS_MED_PATCH: ' || COALESCE(NEW.mri_transdermal_patch, 'NULL') || ', TRANS_MED_PATCH_NOTE: ' || COALESCE(NEW.mri_yes_trans_patch, 'NULL') ||
			', HEARING_AID_OR_DENT: ' || COALESCE(NEW.mri_hear_aids_dentures, 'NULL') || ', MRI_NOTES: ' || COALESCE(NEW.mri_notes, 'NULL');    
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.fn_concat_lp_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.lp_last_updated = CURRENT_DATE; 
    NEW.demographic_procedure_agree_consent_lumbar_puncture_note =
    'LAST_UPDATED: ' || NEW.lp_last_updated || ', RCNT_HEAD_INJURY: ' || COALESCE(NEW.lp_head_injuries, 'NULL') ||
			', MEDS_INFR_BLOOD_CLOT: ' || COALESCE(NEW.lp_med_conflcit_clot, 'NULL') ||
			', RHIST_DIS_INFR_CLOT: ' || COALESCE(NEW.lp_disease_conflcit_clot, 'NULL') ||
			', NEURO_PROBLEMS: ' || COALESCE(NEW.lp_neurological_problems, 'NULL') ||
			', RALLERGY_LATEX: ' || COALESCE(NEW.lp_allergy_lla, 'NULL') ||
            ', SPINAL_INJURY: ' || COALESCE(NEW.lp_spinal_injury, 'NULL') ||
            ', SPINAL_INJURY_NOTE: ' || COALESCE(NEW.lp_yes_spinal_injury, 'NULL') ||
            ', SPINAL_FUSION: ' || COALESCE(NEW.lp_spinal_fusion, 'NULL') ||
            ', SPINAL_FUSION_NOTE: ' || COALESCE(NEW.lp_yes_spinal_fusion, 'NULL') ||
            ', SPINAL_STENOSIS: ' || COALESCE(NEW.lp_spinal_stenosis, 'NULL') ||
            ', SCOLIOSIS: ' || COALESCE(NEW.lp_scoliosis, 'NULL') ||
            ', BMI: ' || COALESCE(NEW.lp_bmi, 'NULL') ||
            ', LP_NOTES: ' || COALESCE(NEW.lp_notes, 'NULL');
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.fn_concat_pet_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.pet_last_updated = CURRENT_DATE; 
    NEW.demographic_procedure_agree_consent_pet_note =
    'LAST_UPDATED: ' || NEW.pet_last_updated || ', RADIATION_THERAPY: ' || COALESCE(NEW.pet_hist_rad_therapy, 'NULL') ||
			', RECENT_PET: ' || COALESCE(NEW.pet_recent_pet_scan, 'NULL') ||
            ', LAST_PET: ' || COALESCE(NEW.pet_date_last_pet, 'NULL') ||
            ', PET_NOTES: ' || COALESCE(NEW.pet_notes, 'NULL');
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_concat_mri_fields
BEFORE UPDATE OF mri_contraindicat_pacemaker, mri_contraindicat_pacemaker_note, mri_contraindicat_metalhead,
mri_contraindicat_metalhead_note, mri_contraindicat_metaleyes, mri_contraindicat_metaldevice, mri_contraindicat_metaldevice_note,
mri_metal_dental, mri_bone_joint_surg, mri_weight_req, mri_pregnant, mri_claustrophobia, mri_med_prob_laying,
mri_yes_laying_pain, mri_iud, mri_surgey_vessels, mri_yes_surgery_vessels, mri_metal_body, mri_yes_metal_body, mri_unremove_pierce,
mri_yes_unremove_pierce, mri_cerebrospinal_shunt, mri_tattoo_dyes, mri_yes_tats_dyes, mri_prev_surgery, mri_surgery_date,
mri_surgery_details, mri_medcon_mri, mri_yes_medcon_mri, mri_asthma_allergies, mri_yes_asthma_allergies,
mri_transdermal_patch, mri_yes_trans_patch, mri_hear_aids_dentures, mri_notes ON adrc.tbl_subject
FOR EACH ROW
WHEN
(
    old.mri_contraindicat_pacemaker IS DISTINCT FROM new.mri_contraindicat_pacemaker OR
    old.mri_contraindicat_pacemaker_note IS DISTINCT FROM new.mri_contraindicat_metalhead OR
    old.mri_contraindicat_metalhead_note IS DISTINCT FROM new.mri_contraindicat_metalhead_note OR
    old.mri_contraindicat_metaleyes IS DISTINCT FROM new.mri_contraindicat_metaleyes OR
    old.mri_contraindicat_metaldevice IS DISTINCT FROM new.mri_contraindicat_metaldevice OR
    old.mri_contraindicat_metaldevice_note IS DISTINCT FROM new.mri_contraindicat_metaldevice_note OR
    old.mri_metal_dental IS DISTINCT FROM new.mri_metal_dental OR
    old.mri_bone_joint_surg IS DISTINCT FROM new.mri_bone_joint_surg OR
    old.mri_weight_req IS DISTINCT FROM new.mri_weight_req OR
    old.mri_pregnant IS DISTINCT FROM new.mri_pregnant OR
    old.mri_claustrophobia IS DISTINCT FROM new.mri_claustrophobia OR
    old.mri_med_prob_laying IS DISTINCT FROM new.mri_med_prob_laying OR
    old.mri_yes_laying_pain IS DISTINCT FROM new.mri_yes_laying_pain OR
    old.mri_iud IS DISTINCT FROM new.mri_iud OR
    old.mri_surgey_vessels IS DISTINCT FROM new.mri_surgey_vessels OR
    old.mri_yes_surgery_vessels IS DISTINCT FROM new.mri_yes_surgery_vessels OR
    old.mri_metal_body IS DISTINCT FROM new.mri_metal_body OR
    old.mri_yes_metal_body IS DISTINCT FROM new.mri_yes_metal_body OR
    old.mri_unremove_pierce IS DISTINCT FROM new.mri_unremove_pierce OR
    old.mri_yes_unremove_pierce IS DISTINCT FROM new.mri_yes_unremove_pierce OR
    old.mri_cerebrospinal_shunt IS DISTINCT FROM new.mri_cerebrospinal_shunt OR
    old.mri_tattoo_dyes IS DISTINCT FROM new.mri_tattoo_dyes OR
    old.mri_yes_tats_dyes IS DISTINCT FROM new.mri_yes_tats_dyes OR
    old.mri_prev_surgery IS DISTINCT FROM new.mri_prev_surgery OR
    old.mri_surgery_date IS DISTINCT FROM new.mri_surgery_date OR
    old.mri_surgery_details IS DISTINCT FROM new.mri_surgery_details OR
    old.mri_medcon_mri IS DISTINCT FROM new.mri_medcon_mri OR
    old.mri_yes_medcon_mri IS DISTINCT FROM new.mri_yes_medcon_mri OR
    old.mri_asthma_allergies IS DISTINCT FROM new.mri_asthma_allergies OR
    old.mri_yes_asthma_allergies IS DISTINCT FROM new.mri_yes_asthma_allergies OR
    old.mri_transdermal_patch IS DISTINCT FROM new.mri_transdermal_patch OR
    old.mri_yes_trans_patch IS DISTINCT FROM new.mri_yes_trans_patch OR
    old.mri_hear_aids_dentures IS DISTINCT FROM new.mri_hear_aids_dentures OR
    old.mri_notes IS DISTINCT FROM new.mri_notes
)
EXECUTE FUNCTION adrc.fn_concat_mri_fields();

CREATE OR REPLACE TRIGGER tgr_concat_lp_fields
BEFORE UPDATE OF lp_head_injuries,
lp_med_conflcit_clot,
lp_disease_conflcit_clot,
lp_neurological_problems,
lp_allergy_lla,
lp_notes,
lp_spinal_injury,
lp_yes_spinal_injury,
lp_spinal_fusion,
lp_yes_spinal_fusion,
lp_spinal_stenosis,
lp_scoliosis,
lp_bmi ON adrc.tbl_subject
FOR EACH ROW
WHEN
(
    old.lp_head_injuries IS DISTINCT FROM new.lp_head_injuries OR
    old.lp_med_conflcit_clot IS DISTINCT FROM new.lp_med_conflcit_clot OR
    old.lp_disease_conflcit_clot IS DISTINCT FROM new.lp_disease_conflcit_clot OR
    old.lp_neurological_problems IS DISTINCT FROM new.lp_neurological_problems OR
    old.lp_allergy_lla IS DISTINCT FROM new.lp_allergy_lla OR
    old.lp_notes IS DISTINCT FROM new.lp_notes OR
    old.lp_spinal_injury IS DISTINCT FROM new.lp_spinal_injury OR
    old.lp_yes_spinal_injury IS DISTINCT FROM new.lp_yes_spinal_injury OR
    old.lp_spinal_fusion IS DISTINCT FROM new.lp_spinal_fusion OR
    old.lp_yes_spinal_fusion IS DISTINCT FROM new.lp_yes_spinal_fusion OR
    old.lp_spinal_stenosis IS DISTINCT FROM new.lp_spinal_stenosis OR
    old.lp_scoliosis IS DISTINCT FROM new.lp_scoliosis OR
    old.lp_bmi IS DISTINCT FROM new.lp_bmi
)
EXECUTE FUNCTION adrc.fn_concat_lp_fields();

CREATE OR REPLACE TRIGGER tgr_concat_pet_fields
BEFORE UPDATE OF pet_hist_rad_therapy, pet_recent_pet_scan,
pet_date_last_pet, pet_notes ON adrc.tbl_subject
FOR EACH ROW
WHEN
(
    old.pet_hist_rad_therapy IS DISTINCT FROM new.pet_hist_rad_therapy OR
    old.pet_recent_pet_scan IS DISTINCT FROM new.pet_recent_pet_scan OR
    old.pet_date_last_pet IS DISTINCT FROM new.pet_date_last_pet OR
    old.pet_notes IS DISTINCT FROM new.pet_notes
)
EXECUTE FUNCTION adrc.fn_concat_pet_fields();