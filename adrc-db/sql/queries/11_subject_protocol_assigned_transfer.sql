UPDATE adrc.tbl_subject_referred AS dest
SET
    referral_source_combo                        = A.recruitment_referral_source,
    subject_referred_status_date                 = A.status_date,
    subject_referred_status_combo                = A.status,
    subject_referred_status_reason               = A.status_reason,
    subject_referred_status_comment              = A.status_comment,
    protocol_key                                 = A.protocol_id,
    refnotes                                     = A."RefNotes"
FROM transfer.tbl_subject_referred AS A
WHERE dest.id = A.subject_referred_rec_id;

SELECT SETVAL('adrc.tbl_subject_referred_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_referred));