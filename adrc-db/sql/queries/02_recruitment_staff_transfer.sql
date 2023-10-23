INSERT INTO adrc.tbl_staff
SELECT
    staff_rec_id                AS staff,
    CURRENT_TIMESTAMP           AS create_date,
    "transferred_from_access"   AS create_by,
    COALESCE(staff_fname, "")   AS first_name,
    staff_mname                 AS middle_name,
    COALESCE(staff_lname, "")   AS last_name,
    staff_credential            AS credentials,
    staff_organization          AS organization,
    staff_department            AS department,
    REGEXP_REPLACE(staff_tel_primary, '[^0-9]', '')     AS tel_primary,
    REGEXP_REPLACE(staff_tel_fax_primary, '[^0-9]', '') AS fax_primary
FROM transfers.tbl_staff
ORDER BY staff_rec_id