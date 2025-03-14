ALTER TABLE adrc.tbl_subject
ADD COLUMN naccid VARCHAR(15),
ADD COLUMN guid VARCHAR(255),
ADD COLUMN ucsd_mrn VARCHAR(255),
ADD COLUMN demographic_study_partner VARCHAR(255),
ADD COLUMN demographic_study_partner_adrc_long_id INTEGER,
ADD COLUMN demographic_consent_caregiver VARCHAR(255),
ADD COLUMN demographic_agree_consent_surrogate_signed VARCHAR(255),
ADD COLUMN surrogate_date DATE,
ADD COLUMN surrogate_name VARCHAR(255),
ADD COLUMN consents_homebound BOOLEAN,
ADD COLUMN demographic_access_to_transportation BOOLEAN,
ADD COLUMN demographic_agree_to_release_address_to_driver BOOLEAN,
ADD COLUMN demographic_agree_outside_contact VARCHAR(255),
ADD COLUMN demographic_procedure_agree_experimental_medication VARCHAR(255),
ADD COLUMN demographic_procedure_consent_autopsy VARCHAR(255),
ADD COLUMN demographic_procedure_consent_autopsy_eyes VARCHAR(255),
ADD COLUMN demographic_procedure_consent_autopsy_chord VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_imaging VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_imaging_con VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_imaging_note TEXT,
ADD COLUMN demographic_procedure_agree_lumbar_puncture VARCHAR(255),
ADD COLUMN demographic_procedure_agree_lumbar_puncture_con VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_lumbar_puncture_note TEXT,
ADD COLUMN demographic_procedure_agree_consent_pet_imaging VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_pet_imaging_con VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_pet_note TEXT,
ADD COLUMN demographic_procedure_agree_consent_saliva VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_saliva_con VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_saliva_note TEXT,
ADD COLUMN demographic_procedure_agree_consent_stool VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_skin_punch VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_tcd_pwv VARCHAR(255),
ADD COLUMN demographic_consent_comment TEXT,
ADD COLUMN dod DATE,
ADD COLUMN time_died VARCHAR(255),
ADD COLUMN cause_of_death VARCHAR(255),
ADD COLUMN where_died VARCHAR(255),
ADD COLUMN autopsy VARCHAR(255),
ADD COLUMN autopsy_letter_date_sent DATE,
ADD COLUMN sympathy_letter_date_sent DATE,
ADD COLUMN demographic_procedure_agree_body_donation VARCHAR(255),
ADD COLUMN path_id VARCHAR(255),
ADD COLUMN non_adc_autopsy BOOLEAN,
ADD COLUMN death_autopsy_notes TEXT,
ADD COLUMN demographic_last_agreement_update_date DATE;

ALTER TABLE adrc.tbl_subject_referred
ADD COLUMN enrollment_date DATE;

CREATE OR REPLACE FUNCTION adrc.fn_set_enrollment_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$ 
BEGIN
    NEW.enrollment_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_enrollment_date
BEFORE INSERT OR UPDATE OF subject_referred_status_combo ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (new.subject_referred_status_combo = 'ENROLLED/CONSENTED' AND new.enrollment_date IS NULL)
EXECUTE FUNCTION adrc.fn_set_enrollment_date();

ALTER TABLE adrc.tbl_recruitment
ADD COLUMN exclude_all_protocols BOOLEAN,
ADD COLUMN exclude_all_date DATE,
ADD COLUMN exclude_all_reason TEXT;

CREATE OR REPLACE FUNCTION adrc.fn_set_exclude_all_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.exclude_all_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_exclude_all_date
BEFORE INSERT OR UPDATE OF exclude_all_protocols ON adrc.tbl_recruitment
FOR EACH ROW
WHEN (new.exclude_all_protocols AND new.exclude_all_date IS NULL)
EXECUTE FUNCTION adrc.fn_set_exclude_all_date();

CREATE OR REPLACE FUNCTION adrc.fn_set_agreements_last_updated_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_last_agreement_update_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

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
    new.demographic_procedure_agree_consent_imaging_con IS NOT NULL OR
    new.demographic_procedure_agree_consent_imaging_note IS NOT NULL OR
    new.demographic_procedure_agree_lumbar_puncture IS NOT NULL OR
    new.demographic_procedure_agree_lumbar_puncture_con IS NOT NULL OR
    new.demographic_procedure_agree_consent_lumbar_puncture_note IS NOT NULL OR
    new.demographic_procedure_agree_consent_pet_imaging IS NOT NULL OR
    new.demographic_procedure_agree_consent_pet_imaging_con IS NOT NULL OR
    new.demographic_procedure_agree_consent_pet_note IS NOT NULL OR
    new.demographic_procedure_agree_consent_saliva IS NOT NULL OR
    new.demographic_procedure_agree_consent_saliva_con IS NOT NULL OR
    new.demographic_procedure_agree_consent_saliva_note IS NOT NULL OR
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
demographic_procedure_agree_consent_imaging_con,
demographic_procedure_agree_consent_imaging_note,
demographic_procedure_agree_lumbar_puncture,
demographic_procedure_agree_lumbar_puncture_con,
demographic_procedure_agree_consent_lumbar_puncture_note,
demographic_procedure_agree_consent_pet_imaging,
demographic_procedure_agree_consent_pet_imaging_con,
demographic_procedure_agree_consent_pet_note,
demographic_procedure_agree_consent_saliva,
demographic_procedure_agree_consent_saliva_con,
demographic_procedure_agree_consent_saliva_note,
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
    old.demographic_procedure_agree_consent_imaging_con IS DISTINCT FROM new.demographic_procedure_agree_consent_imaging_con OR
    old.demographic_procedure_agree_consent_imaging_note IS DISTINCT FROM new.demographic_procedure_agree_consent_imaging_note OR
    old.demographic_procedure_agree_lumbar_puncture IS DISTINCT FROM new.demographic_procedure_agree_lumbar_puncture OR
    old.demographic_procedure_agree_lumbar_puncture_con IS DISTINCT FROM new.demographic_procedure_agree_lumbar_puncture_con OR
    old.demographic_procedure_agree_consent_lumbar_puncture_note IS DISTINCT FROM new.demographic_procedure_agree_consent_lumbar_puncture_note OR
    old.demographic_procedure_agree_consent_pet_imaging IS DISTINCT FROM new.demographic_procedure_agree_consent_pet_imaging OR
    old.demographic_procedure_agree_consent_pet_imaging_con IS DISTINCT FROM new.demographic_procedure_agree_consent_pet_imaging_con OR
    old.demographic_procedure_agree_consent_pet_note IS DISTINCT FROM new.demographic_procedure_agree_consent_pet_note OR
    old.demographic_procedure_agree_consent_saliva IS DISTINCT FROM new.demographic_procedure_agree_consent_saliva OR
    old.demographic_procedure_agree_consent_saliva_con IS DISTINCT FROM new.demographic_procedure_agree_consent_saliva_con OR
    old.demographic_procedure_agree_consent_saliva_note IS DISTINCT FROM new.demographic_procedure_agree_consent_saliva_note OR
    old.demographic_procedure_agree_consent_stool IS DISTINCT FROM new.demographic_procedure_agree_consent_stool OR
    old.demographic_procedure_agree_consent_tcd_pwv IS DISTINCT FROM new.demographic_procedure_agree_consent_tcd_pwv
)
EXECUTE FUNCTION adrc.fn_set_agreements_last_updated_date();

CREATE OR REPLACE FUNCTION adrc.fn_set_status_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$ 
BEGIN
    NEW.subject_referred_status_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_status_date_1
BEFORE UPDATE OF subject_referred_status_combo ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (old.subject_referred_status_combo IS DISTINCT FROM new.subject_referred_status_combo)
EXECUTE FUNCTION adrc.fn_set_status_date();

CREATE OR REPLACE TRIGGER tgr_status_date_2
BEFORE INSERT ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (new.subject_referred_status_combo IS NOT NULL)
EXECUTE FUNCTION adrc.fn_set_status_date();

-- removal requested after initial TABLE definition
-- ALTER TABLE adrc.tbl_subject
-- ADD COLUMN consent_registry_on_file                                    VARCHAR(255),
-- ADD COLUMN demographic_consent_version                                 VARCHAR(255),
-- ADD COLUMN demographic_consent_version_date                            DATE,
-- ADD COLUMN wants_diagnosis                                             VARCHAR(255),
-- ADD COLUMN wants_neuropsych                                            VARCHAR(255),
-- ADD COLUMN feedback_to                                                 VARCHAR(255),
-- ADD COLUMN feedback_by_email                                           VARCHAR(255),
-- ADD COLUMN demographic_procedure_agree_consent_autopsy_signed          VARCHAR(255),
-- ADD COLUMN mortuary_plans                                              VARCHAR(255),
-- ADD COLUMN demographic_procedure_agree_consent_imaging_signed          VARCHAR(255),
-- ADD COLUMN demographic_procedure_agree_lumbar_puncture_signed          VARCHAR(255),
-- ADD COLUMN demographic_veteran                                         VARCHAR(255),
-- ADD COLUMN release_records_signed                                      VARCHAR(255),
-- ADD COLUMN release_records_physician                                   VARCHAR(255);

ALTER TABLE adrc.tbl_subject
ADD COLUMN mri_contraindicat_pacemaker VARCHAR(255),
ADD COLUMN mri_contraindicat_pacemaker_note VARCHAR(255),
ADD COLUMN mri_contraindicat_metalhead VARCHAR(255),
ADD COLUMN mri_contraindicat_metalhead_note VARCHAR(255),
ADD COLUMN mri_contraindicat_metaleyes VARCHAR(255),
ADD COLUMN mri_contraindicat_metaldevice VARCHAR(255),
ADD COLUMN mri_contraindicat_metaldevice_note VARCHAR(255),
ADD COLUMN mri_metal_dental VARCHAR(255),
ADD COLUMN mri_bone_joint_surg VARCHAR(255),
ADD COLUMN mri_weight_req VARCHAR(255),
ADD COLUMN mri_pregnant VARCHAR(255),
ADD COLUMN mri_claustrophobia VARCHAR(255),
ADD COLUMN mri_med_prob_laying VARCHAR(255),
ADD COLUMN mri_yes_laying_pain VARCHAR(255),
ADD COLUMN mri_iud VARCHAR(255),
ADD COLUMN mri_surgey_vessels VARCHAR(255),
ADD COLUMN mri_yes_surgery_vessels VARCHAR(255),
ADD COLUMN mri_metal_body VARCHAR(255),
ADD COLUMN mri_yes_metal_body VARCHAR(255),
ADD COLUMN mri_unremove_pierce VARCHAR(255),
ADD COLUMN mri_yes_unremove_pierce VARCHAR(255),
ADD COLUMN mri_cerebrospinal_shunt VARCHAR(255),
ADD COLUMN mri_tattoo_dyes VARCHAR(255),
ADD COLUMN mri_yes_tats_dyes VARCHAR(255),
ADD COLUMN mri_prev_surgery VARCHAR(255),
ADD COLUMN mri_surgery_date VARCHAR(255),
ADD COLUMN mri_surgery_details VARCHAR(255),
ADD COLUMN mri_medcon_mri VARCHAR(255),
ADD COLUMN mri_yes_medcon_mri VARCHAR(255),
ADD COLUMN mri_asthma_allergies VARCHAR(255),
ADD COLUMN mri_yes_asthma_allergies VARCHAR(255),
ADD COLUMN mri_transdermal_patch VARCHAR(255),
ADD COLUMN mri_yes_trans_patch VARCHAR(255),
ADD COLUMN mri_hear_aids_dentures VARCHAR(255),
ADD COLUMN mri_notes TEXT,
ADD COLUMN lp_head_injuries VARCHAR(255),
ADD COLUMN lp_med_conflcit_clot VARCHAR(255),
ADD COLUMN lp_disease_conflcit_clot VARCHAR(255),
ADD COLUMN lp_neurological_problems VARCHAR(255),
ADD COLUMN lp_allergy_lla VARCHAR(255),
ADD COLUMN lp_notes TEXT,
ADD COLUMN pet_hist_rad_therapy VARCHAR(255),
ADD COLUMN pet_recent_pet_scan VARCHAR(255),
ADD COLUMN pet_date_last_pet VARCHAR(255),
ADD COLUMN pet_notes TEXT;

CREATE OR REPLACE FUNCTION adrc.fn_set_imaging_con()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_imaging_con =
    CASE
        WHEN (
            NEW.mri_contraindicat_pacemaker = 'No' AND
            NEW.mri_contraindicat_metalhead = 'No' AND
            NEW.mri_contraindicat_metaleyes = 'No' AND
            NEW.mri_contraindicat_metaldevice = 'No' AND
            NEW.mri_metal_dental = 'No' AND
            NEW.mri_bone_joint_surg = 'No' AND
            NEW.mri_weight_req = 'No' AND
            NEW.mri_claustrophobia = 'No' AND
            NEW.mri_med_prob_laying = 'No' AND
            NEW.mri_iud = 'No' AND
            NEW.mri_surgey_vessels = 'No' AND
            NEW.mri_metal_body = 'No' AND
            NEW.mri_unremove_pierce = 'No' AND
            NEW.mri_cerebrospinal_shunt = 'No' AND
            NEW.mri_tattoo_dyes = 'No' AND
            NEW.mri_prev_surgery = 'No' AND
            NEW.mri_medcon_mri = 'No' AND
            NEW.mri_transdermal_patch = 'No' AND
            NEW.mri_hear_aids_dentures = 'No') THEN 'No'
        WHEN (NEW.mri_contraindicat_pacemaker = 'Yes' OR NEW.mri_contraindicat_metaleyes = 'Yes') THEN 'Yes'
        ELSE 'Maybe'
    END;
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
            NEW.lp_allergy_lla = 'No') THEN 'No'
        WHEN (NEW.lp_med_conflcit_clot = 'Yes') THEN 'Yes'
        ELSE 'Maybe'
    END;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.fn_set_pet_con()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_pet_imaging_con :=
    CASE
        WHEN (NEW.pet_hist_rad_therapy = 'No' AND NEW.pet_recent_pet_scan = 'No') THEN 'No'
        ELSE 'Maybe'
    END;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_set_imaging_con
BEFORE INSERT OR UPDATE OF mri_contraindicat_pacemaker, mri_contraindicat_metalhead, mri_contraindicat_metaleyes,
mri_contraindicat_metaldevice, mri_metal_dental, mri_bone_joint_surg, mri_weight_req,
mri_claustrophobia, mri_med_prob_laying, mri_iud, mri_surgey_vessels, mri_metal_body,
mri_unremove_pierce, mri_cerebrospinal_shunt, mri_tattoo_dyes, mri_prev_surgery, mri_medcon_mri,
mri_transdermal_patch, mri_hear_aids_dentures ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_set_imaging_con();

CREATE TRIGGER tgr_set_lp_con
BEFORE INSERT OR UPDATE OF lp_head_injuries, lp_med_conflcit_clot, lp_disease_conflcit_clot,
lp_neurological_problems, lp_allergy_lla ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_set_lp_con();

CREATE TRIGGER tgr_set_pet_con
BEFORE INSERT OR UPDATE OF pet_hist_rad_therapy, pet_recent_pet_scan ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_set_pet_con();

CREATE OR REPLACE FUNCTION adrc.fn_concat_mri_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_imaging_note =
    'UPD' || ' | PACEMAKER: ' || COALESCE(NEW.mri_contraindicat_pacemaker,'NULL') || ' | PACEMAKER_NOTE: ' || NEW.mri_contraindicat_pacemaker_note ||
			' | METAL_HEAD: ' || COALESCE(NEW.mri_contraindicat_metalhead, 'NULL') || ' | METAL_HEAD_NOTE: ' || COALESCE(NEW.mri_contraindicat_metalhead_note, 'NULL') ||
			' | METAL_EYES: ' || COALESCE(NEW.mri_contraindicat_metaleyes, 'NULL') ||
			' | IMPED_METAL_DEV: ' || COALESCE(NEW.mri_contraindicat_metaldevice, 'NULL') || ' | IMPED_METAL_DEV_NOTE: ' || COALESCE(NEW.mri_contraindicat_metaldevice_note, 'NULL') ||
			' | DENTAL_IMPL_METAL: ' || COALESCE(NEW.mri_metal_dental, 'NULL') ||
			' | SURGY_BONE: ' || COALESCE(NEW.mri_bone_joint_surg, 'NULL') ||
			' | WEIGH_GT_300: ' || COALESCE(NEW.mri_weight_req, 'NULL') || ' | PREGNANT: ' || COALESCE(NEW.mri_pregnant, 'NULL') ||
			' | PCLAUSTROPHOBIA: ' || COALESCE(NEW.mri_claustrophobia, 'NULL') ||
			' | MED_PROB_FLAT_ON_BCK: ' || COALESCE(NEW.mri_med_prob_laying, 'NULL') || ' | MED_PROB_FLAT_ON_BCK_NOTE: ' || COALESCE(NEW.mri_yes_laying_pain, 'NULL') ||
			' | IUD: ' || COALESCE(NEW.mri_iud, 'NULL') ||
			' | VESSELS_DEVICES: ' || COALESCE(NEW.mri_surgey_vessels, 'NULL') || ' | VESSELS_DEVICES_NOTE: ' || COALESCE(NEW.mri_yes_surgery_vessels, 'NULL') ||
			' | METAL_ON_BODY: ' || COALESCE(NEW.mri_metal_body, 'NULL') || ' | METAL_ON_BODY_NOTE: ' || COALESCE(NEW.mri_yes_metal_body, 'NULL') ||
			' | PIERCING: ' || COALESCE(NEW.mri_unremove_pierce, 'NULL') || ' | PIERCING_NOTE: ' || COALESCE(NEW.mri_yes_unremove_pierce, 'NULL') ||
			' | CSF_SHUNT: ' || COALESCE(NEW.mri_cerebrospinal_shunt, 'NULL') ||
			' | TATTOO: ' || COALESCE(NEW.mri_tattoo_dyes, 'NULL') || ' | TATTOO_NOTE: ' || COALESCE(NEW.mri_yes_tats_dyes, 'NULL') ||
			' | PREV_SURGERY: ' || COALESCE(NEW.mri_prev_surgery, 'NULL') || ' | PREV_SURGERY_DATE: ' || COALESCE(NEW.mri_surgery_date, 'NULL') ||
			' | PREV_SURGERY_DETAILS: ' || COALESCE(NEW.mri_surgery_details, 'NULL') ||
			' | COND_PREV_MRI: ' || COALESCE(NEW.mri_medcon_mri, 'NULL') || ' | COND_PREV_MRI_NOTE: ' || COALESCE(NEW.mri_yes_medcon_mri, 'NULL') ||
			' | ASTHMA_ALLERGY: ' || COALESCE(NEW.mri_asthma_allergies, 'NULL') ||
			' | MED_ALLERGY: ' || COALESCE(NEW.mri_yes_asthma_allergies, 'NULL') ||
			' | TRANS_MED_PATCH: ' || COALESCE(NEW.mri_transdermal_patch, 'NULL') || ' | TRANS_MED_PATCH_NOTE: ' || COALESCE(NEW.mri_yes_trans_patch, 'NULL') ||
			' | HEARING_AID_OR_DENT: ' || COALESCE(NEW.mri_hear_aids_dentures, 'NULL') || ' | MRI_NOTES: ' || COALESCE(NEW.mri_notes, 'NULL') ||
			' | ENDUPD ';
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.fn_concat_lp_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_lumbar_puncture_note =
    'UPD' || ' | RCNT_HEAD_INJURY: ' || COALESCE(NEW.lp_head_injuries, 'NULL') ||
			' | MEDS_INFR_BLOOD_CLOT: ' || COALESCE(NEW.lp_med_conflcit_clot, 'NULL') ||
			' | RHIST_DIS_INFR_CLOT: ' || COALESCE(NEW.lp_disease_conflcit_clot, 'NULL') ||
			' | NEURO_PROBLEMS: ' || COALESCE(NEW.lp_neurological_problems, 'NULL') ||
			' | RALLERGY_LATEX: ' || COALESCE(NEW.lp_allergy_lla, 'NULL') ||
            ' | LP_NOTES: ' || COALESCE(NEW.lp_notes, 'NULL') ||
			' | ENDUPD ';
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION adrc.fn_concat_pet_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_pet_note =
    'UPD' || ' | RADIATION_THERAPY: ' || COALESCE(NEW.pet_hist_rad_therapy, 'NULL') ||
			' | RECENT_PET: ' || COALESCE(NEW.pet_recent_pet_scan, 'NULL') ||
            ' | LAST_PET: ' || COALESCE(NEW.pet_date_last_pet, 'NULL') ||
            ' | PET_NOTES: ' || COALESCE(NEW.pet_notes, 'NULL') ||
			' | ENDUPD ';
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_concat_mri_fields
BEFORE INSERT OR UPDATE OF mri_contraindicat_pacemaker, mri_contraindicat_pacemaker_note, mri_contraindicat_metalhead,
mri_contraindicat_metalhead_note, mri_contraindicat_metaleyes, mri_contraindicat_metaldevice, mri_contraindicat_metaldevice_note,
mri_metal_dental, mri_bone_joint_surg, mri_weight_req, mri_pregnant, mri_claustrophobia, mri_med_prob_laying,
mri_yes_laying_pain, mri_iud, mri_surgey_vessels, mri_yes_surgery_vessels, mri_metal_body, mri_yes_metal_body, mri_unremove_pierce,
mri_yes_unremove_pierce, mri_cerebrospinal_shunt, mri_tattoo_dyes, mri_yes_tats_dyes, mri_prev_surgery, mri_surgery_date,
mri_surgery_details, mri_medcon_mri, mri_yes_medcon_mri, mri_asthma_allergies, mri_yes_asthma_allergies,
mri_transdermal_patch, mri_yes_trans_patch, mri_hear_aids_dentures, mri_notes ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_concat_mri_fields();

CREATE TRIGGER tgr_concat_lp_fields
BEFORE INSERT OR UPDATE OF lp_head_injuries, lp_med_conflcit_clot, lp_disease_conflcit_clot,
lp_neurological_problems, lp_allergy_lla, lp_notes ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_concat_lp_fields();

CREATE TRIGGER tgr_concat_pet_fields
BEFORE INSERT OR UPDATE OF pet_hist_rad_therapy, pet_recent_pet_scan,
pet_date_last_pet, pet_notes ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_concat_pet_fields();
