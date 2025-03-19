-- extraneous and wrong, subject_referred_rec_id may not be correct
DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_referred')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_referred')) THEN
        UPDATE adrc.tbl_subject_referred AS dest
        SET
            referral_source_combo = a.recruitment_referral_source,
            subject_referred_status_date = a.status_date,
            subject_referred_status_combo = a.status,
            subject_referred_status_reason = a.status_reason,
            subject_referred_status_comment = a.status_comment,
            protocol_key = a.protocol_id
        FROM migration.tbl_subject_referred AS a
        WHERE dest.id = a.subject_referred_rec_id;

        PERFORM SETVAL('adrc.tbl_subject_referred_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_referred));
    ELSE
        RAISE NOTICE 'tbl_subject_referred in 11_subject_protocol_assigned_migration.sql missing, skipped';
    END IF;
END
$$;
