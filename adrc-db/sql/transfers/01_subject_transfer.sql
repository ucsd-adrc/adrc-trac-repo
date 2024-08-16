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
    subject_rec_id                              AS id,
    COALESCE(create_date, CURRENT_TIMESTAMP)    AS create_date,
    COALESCE(create_by, '')                     AS create_by,
    subject_fname                               AS first_name,
    COALESCE(subject_mname, '')                 AS middle_name,
    subject_lname                               AS last_name,
    "Regtryid"                                  AS adrc_long_id
FROM transfer.tbl_subject
ORDER BY subject_rec_id;

SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));

create sequence adrc.seq_non_hispanic_adrc_long_id;
select setval('adrc.seq_non_hispanic_adrc_long_id', (select max(adrc_long_id) from adrc.tbl_subject where adrc_long_id between 3000 and 3999));

create sequence adrc.seq_hispanic_adrc_long_id;
select setval('adrc.seq_hispanic_adrc_long_id', (select max(adrc_long_id) from adrc.tbl_subject where adrc_long_id between 8000 and 8999));

create sequence adrc.seq_young_onset_adrc_long_id;
select setval('adrc.seq_young_onset_adrc_long_id', (select max(adrc_long_id) from adrc.tbl_subject where adrc_long_id between 19000 and 19999));
