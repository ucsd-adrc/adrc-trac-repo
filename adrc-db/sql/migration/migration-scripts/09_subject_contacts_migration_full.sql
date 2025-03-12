DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_contacts')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_contacts')) THEN
        CREATE TEMP TABLE temp_validSId AS (
            SELECT
                newcontactinfo_rec_id AS id 
                subject_rec_id AS subject_id,
                subject_contact_address1_type AS contact_type,
                subject_contact_type AS relationship_with_subject,
                subject_contact_live_with_subject AS live_with_subject,
                subject_contact_mailing_address AS is_mailing_address_combo,
                contact_for_scheduling AS agree_contact_for_scheduling_combo,
                "Autopsy_contact" AS autopsy_contact,
                subject_contact_fname AS first_name,
                subject_contact_mname AS middle_name,
                subject_contact_lname AS last_name,
                subject_title_salutation AS salutation,
                include_in_email_blasts AS include_in_email_blasts,
                subject_contact_address1_street1 AS address_street1,
                subject_contact_address1_street2 AS address_street2,
                subject_contact_address1_city AS address_city,
                subject_contact_address1_state AS address_state,
                subject_contact_address1_zip AS address_zip,
                subject_contact_address1_street1 AS mailing_address_street1,
                subject_contact_address1_street2 AS mailing_address_street2,
                subject_contact_address1_city AS mailing_address_city,
                subject_contact_address1_state AS mailing_address_state,
                subject_contact_address1_zip AS mailing_address_zip,
                subject_contact_comment AS comment,
                subject_contact_email_primary AS email_primary,
                subject_contact_email_secondary AS email_secondary,
                CASE
                    WHEN src.subject_contact_preferred_phone IS NOT NULL THEN src.subject_contact_preferred_phone
                    WHEN src.subject_contact_tel_home IS NOT NULL THEN src.subject_contact_tel_home
                    WHEN src.subject_contact_tel_mobile IS NOT NULL THEN subject_contact_tel_mobile
                    WHEN src.subject_contact_tel_fax IS NOT NULL THEN subject_contact_tel_fax
                    ELSE src.subject_contact_tel_work
                END phone_primary,
                CASE
                    WHEN phone_primary = src.subject_contact_tel_mobile THEN TRUE
                    ELSE FALSE
                END phone_primary_mobile,
                CASE
                    WHEN src.subject_contact_tel_mobile IS NOT NULL AND phone_primary != src.subject_contact_tel_mobile THEN src.subject_contact_tel_mobile
                    WHEN src.subject_contact_tel_home IS NOT NULL AND phone_primary != src.subject_contact_tel_home THEN src.subject_contact_tel_home
                    WHEN src.subject_contact_tel_fax IS NOT NULL AND phone_primary != src.subject_contact_tel_fax THEN subject_contact_tel_fax
                    ELSE src.subject_contact_tel_work
                END phone_alt,
                CASE
                    WHEN phone_alt = src.subject_contact_tel_mobile THEN TRUE
                    ELSE FALSE
                END phone_alt_mobile
            FROM mitration.tbl_subject_contacts as src
            WHERE src.subject_rec_id IN (
                SELECT id
                FROM adrc.tbl_subject
            )
        );

        INSERT INTO adrc.tbl_subject_contacts
        (
            id,
            subject_id,
            contact_type,
            relationship_with_subject,
            live_with_subject,
            is_mailing_address_combo,
            agree_contact_for_scheduling_combo,
            autopsy_contact,
            first_name,
            middle_name,
            last_name,
            salutation,
            include_in_email_blasts,
            address_street1,
            address_street2,
            address_city,
            address_state,
            address_zip,
            mailing_address_street1,
            mailing_address_street2,
            mailing_address_city,
            mailing_address_state,
            mailing_address_zip,
            comment,
            email_primary,
            email_secondary,
            phone_primary,
            phone_primary_mobile,
            phone_alt,
            phone_alt_mobile
        ) SELECT
            id,
            subject_id,
            contact_type,
            relationship_with_subject,
            live_with_subject,
            is_mailing_address_combo,
            agree_contact_for_scheduling_combo,
            autopsy_contact,
            first_name,
            middle_name,
            last_name,
            salutation,
            include_in_email_blasts,
            address_street1,
            address_street2,
            address_city,
            address_state,
            address_zip,
            mailing_address_street1,
            mailing_address_street2,
            mailing_address_city,
            mailing_address_state,
            mailing_address_zip,
            comment,
            email_primary,
            email_secondary,
            phone_primary,
            phone_primary_mobile,
            phone_alt,
            phone_alt_mobile
        FROM temp_validSId as src
        WHERE src.id NOT IN (
            SELECT id
            FROM adrc.tbl_subject_contacts
        );

        INSERT INTO adrc.tbl_subject_contacts
        (
            subject_id,
            contact_type,
            relationship_with_subject,
            live_with_subject,
            is_mailing_address_combo,
            agree_contact_for_scheduling_combo,
            autopsy_contact,
            first_name,
            middle_name,
            last_name,
            salutation,
            include_in_email_blasts,
            address_street1,
            address_street2,
            address_city,
            address_state,
            address_zip,
            mailing_address_street1,
            mailing_address_street2,
            mailing_address_city,
            mailing_address_state,
            mailing_address_zip,
            comment,
            email_primary,
            email_secondary,
            phone_primary,
            phone_primary_mobile,
            phone_alt,
            phone_alt_mobile
        ) SELECT
            subject_id,
            contact_type,
            relationship_with_subject,
            live_with_subject,
            is_mailing_address_combo,
            agree_contact_for_scheduling_combo,
            autopsy_contact,
            first_name,
            middle_name,
            last_name,
            salutation,
            include_in_email_blasts,
            address_street1,
            address_street2,
            address_city,
            address_state,
            address_zip,
            mailing_address_street1,
            mailing_address_street2,
            mailing_address_city,
            mailing_address_state,
            mailing_address_zip,
            comment,
            email_primary,
            email_secondary,
            phone_primary,
            phone_primary_mobile,
            phone_alt,
            phone_alt_mobile
        FROM temp_validSId as src
        WHERE src.id NOT IN (
            SELECT id
            FROM adrc.tbl_subject_contacts
        );

        DROP TABLE temp_validSId;

        PERFORM SETVAL('adrc.tbl_subject_contacts_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts));
    ELSE
        RAISE NOTICE 'tbl_subject_contacts in 09_subject_contacts_migration.sql missing, skipped';
    END IF;
END
$$;
