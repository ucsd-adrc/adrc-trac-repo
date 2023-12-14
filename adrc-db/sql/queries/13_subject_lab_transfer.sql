INSERT INTO adrc.tbl_subject_lab
(
    -- id  ( this is auto generated so idk if i have to include this),
    subject_rec_id, 
    create_by,
    create_date,
    lp_protocol_rec_id,
    lp_date_scheduled,
    lp_date_extracted,
    lp_ADRC_vis, 
    lp_ccs_extracted,
    lp_CSFID,
    lp_analyzed,
    lp_date_NCRAD_collected,
    lp_date_local_lab_sent,
    lp_notes,
    lp_clinician,
    mri_protocol_rec_id,
    mri_date_scanned,
    mri_scanner_type,
    mri_scanner_location,
    VMRI_analyzed,
    mri_notes,
    pwv_protocol_rec_id,
    datepwv,
    pwv_ADRCvis,
    pwv_notes,
    pet_protocol_rec_id, 
    pet_date_scanned, 
    pet_image_type, 
    pet_scan_available, 
    pet_analyzed,
    pet_notes, 
    pet_tracer_type
)

SELECT 
    A.subject_rec_id            AS subject_rec_id, 
    B.protocol_rec_id           AS lp_protocol_rec_id,
    B.dateScheduled             AS lp_date_scheduled 
    




FROM transfer.tbl_subject AS A 
LEFT JOIN transfer.tbl_subject_lab_lp AS B 
    ON A.subject_rec_id = B.subject_rec_id 
LEFT JOIN transfer.tbl_subject_lab_mri AS C 
    ON A.subject_rec_id = C.subject_rec_id 
LEFT JOIN transfer.tbl_subject_lab_pwv AS D
    ON A.subject_rec_id = D.subject_rec_id 
LEFT JOIN transfer.tbl_subject_lab_amyloid AS E 
    ON A.subject_rec_id = E.subject_rec_id 
    