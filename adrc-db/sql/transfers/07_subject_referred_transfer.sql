INSERT INTO adrc.tbl_subject_referred 
(
    id,
    create_date,
    create_by,
    subject_id,
    protocol_id
)
SELECT DISTINCT ON (A.subject_rec_id, A.protocol_rec_id)
    A.subject_referred_rec_id               AS id,
    COALESCE(A.create_date, CURRENT_DATE)   AS create_date,
    COALESCE(A.create_by, '')               AS create_by,
    A.subject_rec_id                        AS subject_id,
    A.protocol_rec_id                       AS protocol_id
FROM transfer.tbl_subject_referred AS A
WHERE A.subject_rec_id IN (
    SELECT  subject_rec_id
    FROM    transfer.tbl_subject
);

SELECT SETVAL('adrc.tbl_subject_referred_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_referred));