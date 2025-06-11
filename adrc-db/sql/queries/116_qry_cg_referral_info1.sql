CREATE OR REPLACE VIEW adrc.qry_cg_referral_info1 AS
SELECT
    a.id,
    a.adrc_long_id,
    a.dob,
    a.demographic_sex_at_birth,
    a.hispanic,
    f.subject_status,
    e.demographic_consent_caregiver,
    c.initial_contact_date,
    c.referral_source_combo,
    c.facilitating_program_combo,
    c.referring_clinician_name,
    c.referral_comments,
    d.protocol_id,
    d.subject_referred_status_combo,
    d.subject_referred_status_reason,
    d.subject_referred_status_comment,
    d.subject_referred_status_date
FROM adrc.tbl_subject AS a
LEFT JOIN adrc.tbl_subject_screen AS b
    ON a.id = b.subject_id
LEFT JOIN adrc.tbl_recruitment AS c
    ON a.id = c.subject_id
LEFT JOIN adrc.tbl_subject_referred AS d
    ON a.id = d.subject_id
LEFT JOIN adrc.qry_protocol_long_status AS e
    ON a.id = e.subject_id
LEFT JOIN adrc.qry_protocol_reg_status AS f
    ON a.id = f.subject_id
WHERE c.facilitating_program_combo <> '' OR c.referral_source_combo <> ''
ORDER BY tbl_subject.id;
