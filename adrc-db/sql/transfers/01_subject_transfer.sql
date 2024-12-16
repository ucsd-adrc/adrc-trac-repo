INSERT INTO adrc.tbl_subject
(
    id,
    create_date,
    create_by,
    first_name,
    middle_name,
    last_name,
    adrc_long_id
)
SELECT
    subject_rec_id AS id,
    COALESCE(create_date, CURRENT_TIMESTAMP) AS create_date,
    COALESCE(create_by, '') AS create_by,
    COALESCE(subject_fname, 'BLANK') AS first_name, -- if NULL, replace with 'BLANK'
    COALESCE(subject_mname, '') AS middle_name,
    COALESCE(subject_lname, 'BLANK') AS last_name, -- if NULL, replace with 'BLANK'
    "Regtryid" AS adrc_long_id
FROM transfer.tbl_subject
ORDER BY subject_rec_id;

SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));

CREATE SEQUENCE adrc.seq_non_hispanic_adrc_long_id;
SELECT SETVAL('adrc.seq_non_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 3000 AND 3999));

CREATE SEQUENCE adrc.seq_hispanic_adrc_long_id;
SELECT SETVAL('adrc.seq_hispanic_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 8000 AND 8999));

CREATE SEQUENCE adrc.seq_young_onset_adrc_long_id;
SELECT SETVAL('adrc.seq_young_onset_adrc_long_id', (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 19000 AND 19999));
