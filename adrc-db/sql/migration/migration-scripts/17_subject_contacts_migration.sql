DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_contacts')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_contacts')) THEN
        UPDATE adrc.tbl_subject_contacts AS dest
        SET
            subject_id = src.subject_rec_id,
            contact_type = src.subject_contact_address1_type,
            relationship_with_subject = src.subject_contact_type,
            live_with_subject = src.subject_contact_live_with_subject,
            is_mailing_address_combo = src.subject_contact_mailing_address,
            agree_contact_for_scheduling_combo = src.contact_for_scheduling,
            autopsy_contact = src."Autopsy_contact",
            first_name = src.subject_contact_fname,
            middle_name = src.subject_contact_mname,
            last_name = src.subject_contact_lname,
            salutation = src.subject_title_salutation,
            include_in_email_blasts = src.include_in_email_blasts,
            address_street1 = src.subject_contact_address1_street1,
            address_street2 = src.subject_contact_address1_street2,
            address_city = src.subject_contact_address1_city,
            address_state = src.subject_contact_address1_state,
            address_zip = src.subject_contact_address1_zip,
            mailing_address_street1 = src.subject_contact_address1_street1,
            mailing_address_street2 = src.subject_contact_address1_street2,
            mailing_address_city = src.subject_contact_address1_city,
            mailing_address_state = src.subject_contact_address1_state,
            mailing_address_zip = src.subject_contact_address1_zip,
            comment = src.subject_contact_comment,
            email_primary = src.subject_contact_email_primary,
            email_secondary = src.subject_contact_email_secondary,
            phone_primary = CASE
                WHEN src.subject_contact_preferred_phone IS NOT NULL THEN src.subject_contact_preferred_phone
                WHEN src.subject_contact_tel_home IS NOT NULL THEN src.subject_contact_tel_home
                WHEN src.subject_contact_tel_mobile IS NOT NULL THEN subject_contact_tel_mobile
                WHEN src.subject_contact_tel_fax IS NOT NULL THEN subject_contact_tel_fax
                ELSE src.subject_contact_tel_work
            END,
            phone_primary_mobile = CASE
                WHEN phone_primary = src.subject_contact_tel_mobile THEN TRUE
                ELSE FALSE
            END,
            phone_alt = CASE
                WHEN src.subject_contact_tel_mobile IS NOT NULL AND phone_primary != src.subject_contact_tel_mobile THEN src.subject_contact_tel_mobile
                WHEN src.subject_contact_tel_home IS NOT NULL AND phone_primary != src.subject_contact_tel_home THEN src.subject_contact_tel_home
                WHEN src.subject_contact_tel_fax IS NOT NULL AND phone_primary != src.subject_contact_tel_fax THEN subject_contact_tel_fax
                ELSE src.subject_contact_tel_work
            END,
            phone_alt_mobile = CASE
                WHEN phone_alt = src.subject_contact_tel_mobile THEN TRUE
                ELSE FALSE
            END

        FROM transfer.tbl_subject_contacts AS src
        WHERE dest.id = src.newcontactinfo_rec_id;
    ELSE
        RAISE NOTICE 'tbl_subject_contacts in 17_subject_contacts_migration.sql missing, skipped';
    END IF;
END
$$;
