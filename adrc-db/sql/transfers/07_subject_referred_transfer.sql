INSERT INTO adrc.tbl_subject_referred
(
    id,
    create_date,
    create_by,
    subject_id,
    protocol_id
)
SELECT DISTINCT ON (a.subject_rec_id, a.protocol_rec_id)
    a.subject_referred_rec_id AS id,
    COALESCE(a.create_date, CURRENT_DATE) AS create_date,
    COALESCE(a.create_by, '') AS create_by,
    a.subject_rec_id AS subject_id,
    a.protocol_rec_id AS protocol_id
FROM transfer.tbl_subject_referred AS a
WHERE a.subject_rec_id IN (
    SELECT subject_rec_id
    FROM transfer.tbl_subject
);

SELECT SETVAL('adrc.tbl_subject_referred_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_referred));
