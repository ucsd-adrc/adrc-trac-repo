INSERT INTO adrc.tbl_subject_referred 
(
    id,
    create_date,
    create_by,
    subject_id,
    protocol_id,
    subject_referred_status_date,
    subject_referred_status_id,
    subject_referred_status_reason,
    subject_referred_status_comment,
    protocol_key
)
SELECT 
    subject_referred_rec_id                 AS id,
    COALESCE(A.create_date, CURRENT_DATE)   AS create_date,
    COALESCE(A.create_by, '')               AS create_by,
    A.subject_rec_id                        AS subject_id,
    A.protocol_rec_id                       AS protocol_id,
    A.status_date                           AS subject_referred_status_date,
    B.id                                    AS subject_referred_status_id,
    A.status_reason                         AS subject_referred_status_reason,
    A.status_comment                        AS subject_referred_status_comment,
    A.protocol_id                           AS protocol_key
FROM transfer.tbl_subject_referred AS A
LEFT JOIN adrc.combo_referred_status AS B ON A.status = B.enum
WHERE A.subject_rec_id IN (
    SELECT  subject_rec_id
    FROM    transfer.tbl_subject
);

SELECT setval('adrc.tbl_subject_referred_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_referred));