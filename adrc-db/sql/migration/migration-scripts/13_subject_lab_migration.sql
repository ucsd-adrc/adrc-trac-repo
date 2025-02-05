-- ask if subject_id should be matched or not yeeeeeeeees?
DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_lab_mri')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_lab_mri')) THEN
        MERGE INTO adrc.tbl_subject_lab_mri t
        USING (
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
            FROM migration.tbl_subject_lab_mri AS src
            INNER JOIN adrc.tbl_subject AS chk ON src.subject_rec_id = chk.id;
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                subject_id = s.subject_id,
                protocol_id = s.protocol_id,
                -- scan_available,
                scanned_date = s.scanned_date,
                combo_scanner_type = s.combo_scanner_type,
                combo_scanner_location = s.combo_scanner_location,
                vmri_analyzed = s.vmri_analyzed,
                notes = s.notes
        WHEN NOT MATCHED THEN
            INSERT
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
            VALUES
            (
                s.id,
                s.subject_id,
                s.protocol_id,
                -- scan_available,
                s.scanned_date,
                s.combo_scanner_type,
                s.combo_scanner_location,
                s.vmri_analyzed,
                s.notes
            );
            
    SELECT SETVAL('adrc.tbl_subject_lab_mri_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_mri));
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_lab_lp')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_lab_lp')) THEN
        MERGE INTO adrc.tbl_subject_lab_lp t
        USING (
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
            FROM migration.tbl_subject_lab_lp AS src
            WHERE src.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                subject_id = s.subject_id,
                protocol_id = s.protocol_id,
                scheduled_date = s.scheduled_date,
                extracted_date = s.extracted_date,
                adrc_visit = s.adrc_visit,
                ccs_extracted = s.ccs_extracted,
                csf_sid = s.csf_sid,
                analyzed = s.analyzed,
                ncrad_collected_date = s.ncrad_collected_date,
                ncrad_sent_date = s.ncrad_sent_date,
                local_lab_send_date = s.local_lab_send_date,
                notes = s.notes
        WHEN NOT MATCHED THEN
            INSERT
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
            VALUES
            (
                s.id,
                s.subject_id,
                s.protocol_id,
                s.scheduled_date,
                s.extracted_date,
                s.adrc_visit,
                s.ccs_extracted,
                s.csf_sid,
                s.analyzed,
                s.ncrad_collected_date,
                s.ncrad_sent_date,
                s.local_lab_send_date,
                s.notes
            );
            
    SELECT SETVAL('adrc.tbl_subject_lab_lp_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_lp));
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_lab_pwv')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_lab_pwv')) THEN
        MERGE INTO adrc.tbl_subject_lab_pwv t
        USING (
            SELECT
                src.id,
                src.subject_rec_id AS subject_id,
                src.protocol_rec_id AS protocol_id,
                src.datepwv AS test_date,
                src."ADRCvis"::INTEGER AS adrc_visit,
                src."Notes" AS notes
            FROM migration.tbl_subject_lab_pwv AS src
            WHERE src.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                subject_id = s.subject_id,
                protocol_id = s.protocol_id,
                test_date = s.test_date,
                adrc_visit = s.adrc_visit,
                notes = s.notes
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    subject_id,
                    protocol_id,
                    test_date,
                    adrc_visit,
                    notes
                )
            VALUES
            (
                s.id,
                s.subject_id,
                s.protocol_id,
                s.test_date,
                s.adrc_visit,
                s.notes
            );
            
    SELECT SETVAL('adrc.tbl_subject_lab_pwv_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_pwv));
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_lab_amyloid')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_lab_amyloid')) THEN
        MERGE INTO adrc.tbl_subject_lab_amyloid t
        USING (
            SELECT
                src.subject_rec_id AS subject_id,
                src.protocol_rec_id AS protocol_id,
                src."dateScanned" AS scanned_date,
                src.image_type AS combo_pet_image_type,
                src.image_available AS combo_scan_available
            FROM migration.tbl_subject_lab_amyloid AS src
            WHERE src.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                subject_id = s.subject_id,
                protocol_id = s.protocol_id,
                scanned_date = s.scanned_date,
                combo_pet_image_type = s.combo_pet_image_type,
                combo_scan_available = s.combo_scan_available
        WHEN NOT MATCHED THEN
            INSERT
                (
                    subject_id,
                    protocol_id,
                    scanned_date,
                    combo_pet_image_type,
                    combo_scan_available
                )
            VALUES
            (
                s.subject_id,
                s.protocol_id,
                s.scanned_date,
                s.combo_pet_image_type,
                s.combo_scan_available
            );
            
    SELECT SETVAL('adrc.tbl_subject_lab_amyloid_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_amyloid));
    END IF;
END
$$;
