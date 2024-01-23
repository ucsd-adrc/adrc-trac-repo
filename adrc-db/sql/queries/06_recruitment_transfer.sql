INSERT INTO adrc.tbl_recruitment
(
    create_date,
    create_by,
    subject_id
)
SELECT
    src.create_date         AS create_date,
    src.create_by           AS create_by,
    src.subject_rec_id      AS subject_id
FROM transfer.tbl_recruitment AS src
ORDER BY src.subject_rec_id;

SELECT setval('adrc.tbl_recruitment_id_seq', (SELECT MAX(id) FROM adrc.tbl_recruitment));