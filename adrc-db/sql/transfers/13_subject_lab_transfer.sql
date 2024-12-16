-- Insert missing subjects into adrc.tbl_subject
INSERT INTO adrc.tbl_subject
(
    id,
    first_name,
    last_name
)
SELECT DISTINCT
    src.subject_rec_id AS id,
    'BLANK' AS first_name,
    'BLANK' AS last_name
FROM (
    SELECT subject_rec_id FROM transfer.tbl_subject_lab_mri
    UNION
    SELECT subject_rec_id FROM transfer.tbl_subject_lab_lp
    UNION
    SELECT subject_rec_id FROM transfer.tbl_subject_lab_pwv
    UNION
    SELECT subject_rec_id FROM transfer.tbl_subject_lab_amyloid
) AS src
WHERE NOT EXISTS (
    SELECT 1 FROM adrc.tbl_subject t WHERE t.id = src.subject_rec_id
);


INSERT INTO adrc.tbl_subject_lab_mri
(
    id,
    subject_id,
    protocol_id,
    -- scan_available,
    scanned_date,
    combo_scanner_type,
    combo_scanner_location,
    vmri_analyzed,
    notes
)
SELECT
    src.id,
    src.subject_rec_id AS subject_id,
    src.protocol_rec_id AS protocol_id,
    -- src.scanned             AS scan_available,
    src."dateScanned" AS scanned_date,
    src."scannerType" AS combo_scanner_type,
    src."scannerLocation" AS combo_scanner_location,
    --src."VMRIanalyzed"    AS vmri_analyzed,      
    CASE
        WHEN src."VMRIanalyzed" = 1 THEN (SELECT enum FROM adrc.combo_yes_no WHERE id = 1)
        WHEN src."VMRIanalyzed" = 0 THEN (SELECT enum FROM adrc.combo_yes_no WHERE id = 2)
    END AS vmri_analyzed,
    src."Notes" AS notes
FROM transfer.tbl_subject_lab_mri AS src
INNER JOIN transfer.tbl_subject AS chk ON src.subject_rec_id = chk.subject_rec_id;
SELECT SETVAL('adrc.tbl_subject_lab_mri_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_mri));

INSERT INTO adrc.tbl_subject_lab_lp
(
    id,
    subject_id,
    protocol_id,
    scheduled_date,
    extracted_date,
    adrc_visit,
    ccs_extracted,
    csf_sid,
    analyzed,
    ncrad_collected_date,
    ncrad_sent_date,
    local_lab_send_date,
    notes
)
SELECT
    src.id,
    src.subject_rec_id AS subject_id,
    src.protocol_rec_id AS protocol_id,
    src."dateScheduled"::DATE AS scheduled_date,
    src."dateExtracted" AS extracted_date,
    src."ADRCvis"::INTEGER AS adrc_visit,
    src."ccsExtracted" AS ccs_extracted,
    src."CSFID" AS csf_sid,
    src."Analyzed" AS analyzed,
    src."dateBioStacCollected"::DATE AS ncrad_collected_date,
    src."dateBioStacSent"::DATE AS ncrad_sent_date,
    src."dateLocalLabSent"::DATE AS local_lab_send_date,
    src."Notes" AS notes
FROM transfer.tbl_subject_lab_lp AS src;
SELECT SETVAL('adrc.tbl_subject_lab_lp_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_lp));

INSERT INTO adrc.tbl_subject_lab_pwv
(
    id,
    subject_id,
    protocol_id,
    test_date,
    adrc_visit,
    notes
)
SELECT
    src.id,
    src.subject_rec_id AS subject_id,
    src.protocol_rec_id AS protocol_id,
    src.datepwv AS test_date,
    src."ADRCvis"::INTEGER AS adrc_visit,
    src."Notes" AS notes
FROM transfer.tbl_subject_lab_pwv AS src;
SELECT SETVAL('adrc.tbl_subject_lab_pwv_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_pwv));

INSERT INTO adrc.tbl_subject_lab_amyloid
(
    subject_id,
    protocol_id,
    scanned_date,
    combo_pet_image_type,
    combo_scan_available
)
SELECT
    src.subject_rec_id AS subject_id,
    src.protocol_rec_id AS protocol_id,
    src."dateScanned" AS scanned_date,
    src.image_type AS combo_pet_image_type,
    src.image_available AS combo_scan_available
FROM transfer.tbl_subject_lab_amyloid AS src;
SELECT SETVAL('adrc.tbl_subject_lab_amyloid_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_amyloid));
