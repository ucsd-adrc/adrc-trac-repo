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
            FROM transfer.tbl_subject_lab_mri AS src
            INNER JOIN migration.tbl_subject AS chk ON src.subject_rec_id = chk.subject_rec_id;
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
    AND TABLE_NAME = 'reptb')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'reptb')) THEN
        MERGE INTO adrc.reptb t
        USING (
            intable
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                v = s.v,
                val = s.val
        WHEN NOT MATCHED THEN
            INSERT
                (
                    v,
                    val
                )
            VALUES
            (
                s.v,
                s.val
            );
            
    endcommands
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'reptb')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'reptb')) THEN
        MERGE INTO adrc.reptb t
        USING (
            intable
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                v = s.v,
                val = s.val
        WHEN NOT MATCHED THEN
            INSERT
                (
                    v,
                    val
                )
            VALUES
            (
                s.v,
                s.val
            );
            
    endcommands
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'reptb')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'reptb')) THEN
        MERGE INTO adrc.reptb t
        USING (
            intable
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                v = s.v,
                val = s.val
        WHEN NOT MATCHED THEN
            INSERT
                (
                    v,
                    val
                )
            VALUES
            (
                s.v,
                s.val
            );
            
    endcommands
    END IF;
END
$$;
