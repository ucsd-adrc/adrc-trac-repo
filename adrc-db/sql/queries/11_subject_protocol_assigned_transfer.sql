UPDATE adrc.tbl_subject_referred AS dest
SET
    subject_referred_status_date    = A.status_date,
    subject_referred_status_id      = B.id,
    subject_referred_status_reason  = A.status_reason,
    subject_referred_status_comment = A.status_comment,
    protocol_key                    = A.protocol_id
FROM transfer.tbl_subject_referred AS A
LEFT JOIN adrc.combo_referred_status AS B ON A.status = B.enum
WHERE dest.id = A.subject_referred_rec_id;

SELECT SETVAL('adrc.tbl_subject_referred_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_referred));