DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_recruitment')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_recruitment')) THEN
        UPDATE adrc.tbl_recruitment AS src
        SET
            referral_source_combo = a.recruitment_referral_source,
            referral_is_nonprof_combo = a.recruitment_referral_nonprof,
            facilitating_program_combo = a."facilitatingProgram",
            initial_contact_date = a.date_initial_contact,
            referring_clinician_name = a."RefPhysician",
            referral_comments = a.recruitment_referral_comment,
            comments = a.recruitment_comments,
            med_record_packet_mailed_date_1 = a.record_packetmailed_1,
            med_record_packet_mailed_date_2 = a.record_packetmailed_2,
            med_record_signed_auth_receive_date = a.record_signedauthrcvd,
            med_record_permission_receive_date = a.date_permission_provide_enrollment_status_received,
            med_record_enrollment_status_send_date = a.date_enrollment_status_sent
        FROM migration.tbl_recruitment AS a
        WHERE src.subject_id = a.subject_rec_id;
    ELSE
        RAISE NOTICE 'tbl_recruitment in 10_subject_recruitment_migration.sql missing, skipped';
    END IF;
END
$$;
