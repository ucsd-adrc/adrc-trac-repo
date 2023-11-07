INSERT INTO adrc.tbl_staff
SELECT
    staff_rec_id                AS staff,
    CURRENT_TIMESTAMP           AS create_date,
    "transferred_from_access"   AS create_by,
    staff_active_ck             AS is_active, 
    inactive_date               AS inactive_date,
    staff_physician_ck          AS has_physician,
    staff_ucsd_ck               AS is_from_ucsd,
    staff_adrc_ck               AS is_from_adrc,
    staff_prom_ck               AS is_promatora,
    staff_type_rec_id           AS staff_type_id, 

    (SELECT adrc.tbl_staff.id
        FROM    adrc.tbl_staff
        JOIN    transfers.combo_staff_location
        ON      adrc.tbl_staff.staff_location_id = location_rec_id
        WHERE   transfers.combo_staff_location.locaton_suite = adrc.combo_staff_location.suite
        AND     transfers.combo_staff_location.location_room = adrc.combo_staff_location.room
    )                           AS staff_location_id,
  

    staff_url                   AS staff_url,  
    COALESCE(staff_fname, "")   AS first_name,
    staff_mname                 AS middle_name,
    COALESCE(staff_lname, "")   AS last_name,
    staff_credential            AS credentials,
    staff_organization          AS organization,
    staff_department            AS department,
    staff_medical_group         AS medical_group, 
    outreach_speciality         AS outreach_speciality, 
    staff_ucsd_mail_code        AS ucsd_mail_code, 
    staff_email_primary         AS email_primary, 
    staff_email_alternate       AS email_alternate, 
    REGEXP_REPLACE(staff_tel_primary, '[^0-9]', '')     AS tel_primary,
    staff_tel_primary_ext       AS tel_primary_ext, 
    REGEXP_REPLACE(staff_tel_fax_primary, '[^0-9]', '') AS fax_primary,
    staff_tel_fax_primary_note  AS fax_primary_note,
    staff_address1_street1      AS address1_street1,
    staff_address1_street2      AS address1_street2,
    staff_address1_city         AS address1_city, 
    LTRIM(staff_address1_state)                         AS address1_state,
    staff_address1_zip          AS address1_zip, 
    outreach_visit_made         AS outreach_visit_date, 
    staff_visit_notes           AS visit_notes


FROM transfers.tbl_staff
JOIN adrc.combo_staff_location
ORDER BY staff_rec_id

