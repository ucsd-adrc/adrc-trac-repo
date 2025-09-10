ALTER TABLE adrc.tbl_subject
ADD COLUMN lp_spinal_injury VARCHAR(255),
ADD COLUMN lp_yes_spinal_injury VARCHAR(255),
ADD COLUMN lp_spinal_fusion VARCHAR(255),
ADD COLUMN lp_yes_spinal_fusion VARCHAR(255),
ADD COLUMN lp_spinal_stenosis VARCHAR(255),
ADD COLUMN lp_scoliosis VARCHAR(255),
ADD COLUMN lp_bmi VARCHAR(255);

CREATE OR REPLACE FUNCTION adrc.fn_concat_lp_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_procedure_agree_consent_lumbar_puncture_note =
    'RCNT_HEAD_INJURY: ' || COALESCE(NEW.lp_head_injuries, 'NULL') ||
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
            ', LP_NOTES: ' || COALESCE(NEW.lp_notes, 'NULL') ||
			' | ENDUPD ';
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS tgr_concat_lp_fields;

CREATE TRIGGER tgr_concat_lp_fields
BEFORE UPDATE OF lp_head_injuries, lp_med_conflcit_clot, lp_disease_conflcit_clot,
lp_neurological_problems, lp_allergy_lla, lp_spinal_injury, lp_yes_spinal_injury, lp_spinal_fusion, lp_yes_spinal_fusion, lp_spinal_stenosis, lp_scoliosis, lp_bmi, lp_notes ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_concat_lp_fields();