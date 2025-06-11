UPDATE adrc.tbl_subject_referred AS dest
SET
    referral_source_combo = a.recruitment_referral_source,
    subject_referred_status_combo = a.status,
    subject_referred_status_reason = a.status_reason,
    subject_referred_status_comment = a.status_comment,
    protocol_key = a.protocol_id
FROM transfer.tbl_subject_referred AS a
WHERE dest.id = a.subject_referred_rec_id;

UPDATE adrc.tbl_subject_referred AS dest
SET
    subject_referred_status_combo = 'POST-CONSENT-DIED'
FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id AND (src."DOD" IS NOT NULL OR src."PATHID" IS NOT NULL);

-- isolated this column to avoid trigger changing value after transfer
UPDATE adrc.tbl_subject_referred AS dest
SET
    subject_referred_status_date = a.status_date
FROM transfer.tbl_subject_referred AS a
WHERE dest.id = a.subject_referred_rec_id;

-- isolated this column to avoid trigger changing value after transfer
UPDATE adrc.tbl_subject_referred AS dest
SET
    consent_date = b.subject_demographic_consent_version_date
FROM transfer.tbl_subject_referred AS a
LEFT JOIN transfer.tbl_subject AS b ON a.subject_rec_id = b.subject_rec_id
WHERE dest.id = a.subject_referred_rec_id AND a.protocol_rec_id = 55;

SELECT SETVAL('adrc.tbl_subject_referred_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_referred));
