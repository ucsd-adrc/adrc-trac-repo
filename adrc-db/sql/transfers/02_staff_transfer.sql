INSERT INTO adrc.tbl_staff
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
SELECT
    staff_rec_id                AS id,
    CURRENT_TIMESTAMP           AS create_date,
    COALESCE(create_by, '')     AS create_by,
    COALESCE(staff_fname, '')   AS first_name,
    staff_mname                 AS middle_name,
    COALESCE(staff_lname, '')   AS last_name,
    staff_credential            AS credentials,
    D.enum                      AS staff_type_combo, 
    A.staff_organization        AS organization,
    staff_department            AS department,
    staff_medical_group         AS medical_group, 
    outreach_speciality         AS outreach_speciality, 
    C.id                        AS staff_location_id,
    staff_ucsd_mail_code        AS ucsd_mail_code, 
    inactive_date               AS inactive_date,
    staff_active_ck             AS is_active, 
    staff_physician_ck          AS has_clinician,
    staff_ucsd_ck               AS is_from_ucsd,
    staff_adrc_ck               AS is_from_adrc,
    staff_prom_ck               AS is_promatora,
    staff_tel_primary           AS tel_primary,
    staff_tel_primary_ext       AS tel_primary_ext, 
    staff_tel_primary_note      AS tel_primary_note,
    staff_tel_fax_primary       AS fax_primary,
    staff_tel_fax_primary_note  AS fax_primary_note,
    E.mr_tel                    AS med_record_tel,
    E.mr_fax                    AS med_record_fax,
    staff_email_primary         AS email_primary, 
    staff_email_alternate       AS email_alternate, 
    staff_url                   AS staff_url,  
    staff_address1_street1      AS address1_street1,
    staff_address1_street2      AS address1_street2,
    staff_address1_city         AS address1_city, 
    LTRIM(staff_address1_state) AS address1_state,
    staff_address1_zip          AS address1_zip, 
    outreach_visit_made         AS outreach_visit_date, 
    staff_visit_notes           AS visit_notes
FROM transfer.tbl_staff AS A
LEFT JOIN transfer.combo_staff_location AS B 
    ON A.location_rec_id = B.location_rec_id
LEFT JOIN adrc.combo_staff_location AS C 
    ON  B.locaton_suite = C.suite
    AND B.location_room = C.room
LEFT JOIN adrc.combo_staff_type AS D
    ON A.staff_type_rec_id = D.id
LEFT JOIN transfer.tbl_medical_record AS E
    ON A.staff_organization = E.staff_organization
ORDER BY staff_rec_id;

SELECT SETVAL('adrc.tbl_staff_id_seq', (SELECT MAX(id) FROM adrc.tbl_staff));