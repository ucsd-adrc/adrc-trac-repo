-- isolated this column to avoid trigger changing value after transfer
UPDATE adrc.tbl_subject_referred AS dest
SET
    consent_date = b.subject_demographic_consent_version_date
FROM transfer.tbl_subject_referred AS a
LEFT JOIN transfer.tbl_subject AS b ON a.subject_rec_id = b.subject_rec_id
WHERE dest.id = a.subject_referred_rec_id AND a.protocol_rec_id = 55;