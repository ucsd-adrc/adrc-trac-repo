CREATE OR REPLACE VIEW adrc.qry_subject_lab_pet_amy_last AS
SELECT DISTINCT ON (subject_id)
    subject_id,
    LAST_VALUE(adrc_long_id) OVER (PARTITION BY subject_id) AS adrc_long_id,
    LAST_VALUE(subject_referred_status_combo) OVER (PARTITION BY subject_id) AS amy_status,
    LAST_VALUE(subject_referred_status_date) OVER (PARTITION BY subject_id) AS amy_status_date,
    LAST_VALUE(protocol_id) OVER (PARTITION BY subject_id) AS amy_protocol_id,
    LAST_VALUE(protocol_title) OVER (PARTITION BY subject_id) AS amy_protocol_title,
    LAST_VALUE(scanned_date) OVER (PARTITION BY subject_id) AS amy_scanned_date,
    demographic_procedure_agree_consent_amyloid_imaging AS agree_to_pet_amy,
    demographic_procedure_agree_consent_amyloid_imaging_con AS contra_pet_amy,
    demographic_procedure_agree_consent_pet_note AS pet_amy_note
FROM adrc.qry_subject_lab_pet_full
WHERE adrc.qry_subject_lab_pet_full.combo_pet_image_type = 'Amy' OR adrc.qry_subject_lab_pet_full.combo_pet_image_type IS NULL
ORDER BY subject_id, scanned_date DESC
