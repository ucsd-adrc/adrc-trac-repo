INSERT INTO adrc.tbl_subject_lab
(
    -- id  ( this is auto generated so idk if i have to include this),
    subject_rec_id, 
    create_date,
    create_by,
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
    mri_protocol_rec_id,
    mri_date_scanned,
    mri_scanner_type,
    mri_scanner_location,
    VMRI_analyzed,
    mri_notes,
    pwv_protocol_rec_id,
    pwv_date,
    pwv_ADRCvis,
    pwv_notes,
    pet_protocol_rec_id,
    pet_image_type, 
    pet_scan_available
)

SELECT 
    A.subject_rec_id                            AS subject_rec_id, 
    COALESCE(A.create_date, CURRENT_DATE)       AS create_date,
    COALESCE(A.create_by, '')                   AS create_by,
    B.protocol_rec_id           AS lp_protocol_rec_id,
    B."dateScheduled"           AS lp_date_scheduled,
    B."dateExtracted"           AS lp_date_extracted,
    B."ADRCvis"                 AS ADRC_vis,
    B."ccsExtracted"            AS lp_ccs_extracted,
    B."CSFID"                   AS lp_CSFID,
    B."Analyzed"                AS lp_analyzed,
    B."dateBioStacCollected"    AS lp_date_NCRAD_collected,
    B."dateLocalLabSent"        AS lp_date_local_lab_sent,
    B."Notes"                   AS lp_notes,
    C.protocol_rec_id           AS mri_protocol_rec_id,
    C."dateScanned"             AS mri_date_scanned, 
    C."scannerType"             AS mri_scanner_type, 
    C."scannerLocation"         AS mri_scanner_location,
    C."VMRIanalyzed"            AS VMRI_analyzed,
    C."Notes"                   AS mri_notes,
    D.protocol_rec_id           AS pwv_protocol_rec_id,
    D.datepwv                   AS pwv_date,
    D."ADRCvis"                 AS pwv_ADRC_vis,
    D."Notes"                   AS pwv_notes,
    E.protocol_rec_id           AS pet_protocol_rec_id,
    E.image_type                AS pet_image_type,
    E.image_available           AS pet_scan_available

FROM transfer.tbl_subject AS A 
LEFT JOIN transfer.tbl_subject_lab_lp AS B 
    ON A.subject_rec_id = B.subject_rec_id 
LEFT JOIN transfer.tbl_subject_lab_mri AS C 
    ON A.subject_rec_id = C.subject_rec_id 
LEFT JOIN transfer.tbl_subject_lab_pwv AS D
    ON A.subject_rec_id = D.subject_rec_id 
LEFT JOIN transfer.tbl_subject_lab_amyloid AS E 
    ON A.subject_rec_id = E.subject_rec_id 
    