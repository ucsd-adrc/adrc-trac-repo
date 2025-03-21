-- will be given updates on what to do about migration.combo_staff_location

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_staff')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_staff_location')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_staff_location')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_staff_type')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_medical_record')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_staff')) THEN
        MERGE INTO adrc.tbl_staff t
        USING (
            SELECT
                staff_rec_id AS id,
                CURRENT_TIMESTAMP AS create_date,
                COALESCE(create_by, '') AS create_by,
                COALESCE(staff_fname, '') AS first_name,
                staff_mname AS middle_name,
                COALESCE(staff_lname, '') AS last_name,
                staff_credential AS credentials,
                d.enum AS staff_type_combo,
                a.staff_organization AS organization,
                staff_department AS department,
                staff_medical_group AS medical_group,
                outreach_speciality,
                c.id AS staff_location_id,
                staff_ucsd_mail_code AS ucsd_mail_code,
                inactive_date,
                staff_active_ck AS is_active,
                staff_physician_ck AS has_clinician,
                staff_ucsd_ck AS is_from_ucsd,
                staff_adrc_ck AS is_from_adrc,
                staff_prom_ck AS is_promatora,
                staff_tel_primary AS tel_primary,
                staff_tel_primary_ext AS tel_primary_ext,
                staff_tel_primary_note AS tel_primary_note,
                staff_tel_fax_primary AS fax_primary,
                staff_tel_fax_primary_note AS fax_primary_note,
                e.mr_tel AS med_record_tel,
                e.mr_fax AS med_record_fax,
                staff_email_primary AS email_primary,
                staff_email_alternate AS email_alternate,
                staff_url,
                staff_address1_street1 AS address1_street1,
                staff_address1_street2 AS address1_street2,
                staff_address1_city AS address1_city,
                LTRIM(staff_address1_state) AS address1_state,
                staff_address1_zip AS address1_zip,
                outreach_visit_made AS outreach_visit_date,
                staff_visit_notes AS visit_notes
            FROM migration.tbl_staff AS a
            LEFT JOIN migration.combo_staff_location AS b
                ON a.location_rec_id = b.location_rec_id
            LEFT JOIN adrc.combo_staff_location AS c
                ON
                    b.locaton_suite = c.suite
                    AND b.location_room = c.room
            LEFT JOIN adrc.combo_staff_type AS d
                ON a.staff_type_rec_id = d.id
            LEFT JOIN adrc.tbl_medical_record AS e
                ON a.staff_organization = e.staff_organization
            ORDER BY staff_rec_id
        ) s
            ON t.id = s.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                create_date = s.create_date,
                create_by = s.create_by,
                first_name = s.first_name,
                middle_name = s.middle_name,
                last_name = s.last_name,
                credentials = s.credentials,
                staff_type_combo = s.staff_type_combo,
                organization = s.organization,
                department = s.department,
                medical_group = s.medical_group,
                outreach_speciality = s.outreach_speciality,
                staff_location_id = s.staff_location_id,
                ucsd_mail_code = s.ucsd_mail_code,
                inactive_date = s.inactive_date,
                is_active = s.is_active,
                has_clinician = s.has_clinician,
                is_from_ucsd = s.is_from_ucsd,
                is_from_adrc = s.is_from_adrc,
                is_promatora = s.is_promatora,
                tel_primary = s.tel_primary,
                tel_primary_ext = s.tel_primary_ext,
                tel_primary_note = s.tel_primary_note,
                fax_primary = s.fax_primary,
                fax_primary_note = s.fax_primary_note,
                med_record_tel = s.med_record_tel,
                med_record_fax = s.med_record_fax,
                email_primary = s.email_primary,
                email_alternate = s.email_alternate,
                staff_url = s.staff_url,
                address1_street1 = s.address1_street1,
                address1_street2 = s.address1_street2,
                address1_city = s.address1_city,
                address1_state = s.address1_state,
                address1_zip = s.address1_zip,
                outreach_visit_date = s.outreach_visit_date,
                visit_notes = s.visit_notes
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    create_date,
                    create_by,
                    first_name,
                    middle_name,
                    last_name,
                    credentials,
                    staff_type_combo,
                    organization,
                    department,
                    medical_group,
                    outreach_speciality,
                    staff_location_id,
                    ucsd_mail_code,
                    inactive_date,
                    is_active,
                    has_clinician,
                    is_from_ucsd,
                    is_from_adrc,
                    is_promatora,
                    tel_primary,
                    tel_primary_ext,
                    tel_primary_note,
                    fax_primary,
                    fax_primary_note,
                    med_record_tel,
                    med_record_fax,
                    email_primary,
                    email_alternate,
                    staff_url,
                    address1_street1,
                    address1_street2,
                    address1_city,
                    address1_state,
                    address1_zip,
                    outreach_visit_date,
                    visit_notes
                )
            VALUES
            (
                s.id,
                s.create_date,
                s.create_by,
                s.first_name,
                s.middle_name,
                s.last_name,
                s.credentials,
                s.staff_type_combo,
                s.organization,
                s.department,
                s.medical_group,
                s.outreach_speciality,
                s.staff_location_id,
                s.ucsd_mail_code,
                s.inactive_date,
                s.is_active,
                s.has_clinician,
                s.is_from_ucsd,
                s.is_from_adrc,
                s.is_promatora,
                s.tel_primary,
                s.tel_primary_ext,
                s.tel_primary_note,
                s.fax_primary,
                s.fax_primary_note,
                s.med_record_tel,
                s.med_record_fax,
                s.email_primary,
                s.email_alternate,
                s.staff_url,
                s.address1_street1,
                s.address1_street2,
                s.address1_city,
                s.address1_state,
                s.address1_zip,
                s.outreach_visit_date,
                s.visit_notes
            );
            
        PERFORM SETVAL('adrc.tbl_staff_id_seq', (SELECT MAX(id) FROM adrc.tbl_staff));
    ELSE
        RAISE NOTICE 'One or more tables needed in 03_staff_migration.sql missing, skipped';
    END IF;
END
$$;
