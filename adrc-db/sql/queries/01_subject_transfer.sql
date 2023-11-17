INSERT INTO adrc.tbl_subject
(
    id,
    create_date,
    create_by,
    regtry_id,
    first_name,
    middle_name,
    last_name   
)
SELECT
    subject_rec_id                              AS id,
    COALESCE(create_date, CURRENT_TIMESTAMP)    AS create_date,
    COALESCE(create_by, '')                     AS create_by,
    "Regtryid"                                  AS regtry_id,
    subject_fname                               AS first_name,
    COALESCE(subject_mname, '')                 AS middle_name,
    subject_lname                               AS last_name
FROM transfer.tbl_subject
ORDER BY subject_rec_id
;