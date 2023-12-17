INSERT INTO adrc.tbl_staff
(
    id,
    create_date,
    create_by,
    first_name,
    middle_name,
    last_name,
    organization,
    department,
    tel_primary,
    fax_primary
)
SELECT
    staff_rec_id                AS id,
    CURRENT_TIMESTAMP           AS create_date,
    COALESCE(create_by, '')     AS create_by,
    COALESCE(staff_fname, '')   AS first_name,
    staff_mname                 AS middle_name,
    COALESCE(staff_lname, '')   AS last_name,
    staff_organization          AS organization,
    staff_department            AS department,
    REGEXP_REPLACE(staff_tel_primary, '[^0-9]', '', 'g')        AS tel_primary,
    REGEXP_REPLACE(staff_tel_fax_primary, '[^0-9]', '', 'g')    AS fax_primary
FROM transfer.tbl_staff
ORDER BY staff_rec_id;

SELECT setval('adrc.tbl_staff_id_seq', (SELECT MAX(id) FROM adrc.tbl_staff));