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
    