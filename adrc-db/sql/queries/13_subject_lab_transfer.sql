INSERT INTO adrc.tbl_subject_lab_mri
(
    id,
    subject_id,
    protocol_id,
    -- + mri_scan_available,
    mri_date_scanned,
    mri_scanner_type,
    mri_scanner_location,
    VMRI_analyzed,
    mri_notes
)
SELECT 
    src.id              AS id,
    src.subject_rec_id      AS subject_id,
    src.protocol_rec_id     AS protocol_id,
    -- + src.scanned             AS mri_scan_available,
    src."dateScanned"       AS mri_date_scanned,
    src."scannerType"       AS mri_scanner_type,
    src."scannerLocation"   AS mri_scanner_location,
    src."VMRIanalyzed"      AS VMRI_analyzed,
    src."Notes"             AS mri_notes
FROM transfer.tbl_subject_lab_mri AS src
INNER JOIN transfer.tbl_subject AS chk ON src.subject_rec_id = chk.subject_rec_id;
SELECT SETVAL('adrc.tbl_subject_lab_mri_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_mri));

INSERT INTO adrc.tbl_subject_lab_lp
(
    id,
    subject_id,
    protocol_id,
    lp_date_scheduled,
    lp_date_extracted,
    lp_ADRC_vis,
    lp_ccs_extracted,
    lp_CSFID,
    lp_analyzed,
    lp_date_NCRAD_collected,
    -- + lp_date_NCRAD_sent
    lp_date_local_lab_sent,
    lp_notes
)
SELECT 
    src.id                      AS id,
    src.subject_rec_id          AS subject_id,
    src.protocol_rec_id         AS protocol_id,
    src."dateScheduled"         AS lp_date_scheduled,
    src."dateExtracted"         AS lp_date_extracted,
    src."ADRCvis"               AS lp_ADRC_vis,
    src."ccsExtracted"          AS lp_ccs_extracted,
    src."CSFID"                 AS lp_CSFID,
    src."Analyzed"              AS lp_analyzed,
    src."dateBioStacCollected"  AS lp_date_NCRAD_collected,
    -- + dateBioStacSent  AS lp_date_NCRAD_sent
    src."dateLocalLabSent"      AS lp_date_local_lab_sent,
    src."Notes"                 AS lp_notes
FROM transfer.tbl_subject_lab_lp AS src;
SELECT SETVAL('adrc.tbl_subject_lab_lp_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_lp));

INSERT INTO adrc.tbl_subject_lab_pwv
(
    id,
    subject_id,
    protocol_id,
    pwv_date,
    pwv_ADRCvis,
    -- + pwv_status
    pwv_notes
)
SELECT
    src.id              AS id,
    src.subject_rec_id  AS subject_id,
    src.protocol_rec_id AS protocol_id,
    src.datepwv         AS pwv_date,
    src."ADRCvis"       AS pwv_ADRCvis,
    -- + status pwv_status
    src."Notes"         AS pwv_notes
FROM transfer.tbl_subject_lab_pwv AS src;
SELECT SETVAL('adrc.tbl_subject_lab_pwv_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_pwv));

INSERT INTO adrc.tbl_subject_lab_amyloid
(
    subject_id,
    protocol_id,
    pet_date_scanned,
    pet_image_type,
    pet_scan_available
)
SELECT
    src.subject_rec_id  AS subject_id,
    src.protocol_rec_id AS protocol_id,
    src."dateScanned"   AS pet_date_scanned,
    src.image_type      AS pet_image_type,
    src.image_available AS pet_scan_available
FROM transfer.tbl_subject_lab_amyloid AS src;
SELECT SETVAL('adrc.tbl_subject_lab_amyloid_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_amyloid));