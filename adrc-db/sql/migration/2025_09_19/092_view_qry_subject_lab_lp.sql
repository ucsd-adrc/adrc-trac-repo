CREATE OR REPLACE VIEW adrc.qry_subject_lab_lp AS
WITH qry_subject_referred AS (
    SELECT
        a.subject_id,
        a.protocol_id,
        a.subject_referred_status_combo,
        a.subject_referred_status_date,
        a.subject_referred_status_comment,
        a.subject_referred_status_reason,
        b.facilitating_program_combo,
        b.referral_source_combo,
        b.referral_comments,
        d.contact_dx,
        c.last_dx,
        c.hispanic,
        c.demographic_language_1,
        c.demographic_language_1_degree,
        c.demographic_language_2,
        c.demographic_language_2_degree,
        c.demographic_language_3,
        COALESCE(e.abbreviation, e.title) AS title,
        e.require_lumbar_puncture,
        e.require_mri,
        e.require_pet_tau
    FROM adrc.tbl_subject_referred AS a
    LEFT JOIN adrc.tbl_recruitment AS b
        ON a.subject_id = b.subject_id
    LEFT JOIN adrc.tbl_subject AS c
        ON c.id = a.subject_id
    LEFT JOIN adrc.tbl_subject_screen AS d
        ON d.subject_id = a.subject_id
    LEFT JOIN adrc.tbl_protocol AS e
        ON e.id = a.protocol_id
),

qry_subject_lab_lp_left AS (
    SELECT
        b.adrc_long_id,
        b.demographic_sex_at_birth,
        EXTRACT(YEAR FROM (AGE(CURRENT_DATE, b.dob))) AS age,
        b.last_dx,
        a.*,
        ref.subject_id AS ref_subject_id,
        ref.protocol_id AS ref_protocol_id,
        COALESCE(c.abbreviation, c.title) AS title,
        ref.subject_referred_status_combo,
        ref.subject_referred_status_date
    FROM adrc.tbl_subject_lab_lp AS a
    LEFT JOIN adrc.tbl_subject AS b
        ON a.subject_id = b.id
    LEFT JOIN adrc.tbl_subject_referred AS ref
        ON ref.subject_id = a.subject_id AND ref.protocol_id = a.protocol_id
    LEFT JOIN adrc.tbl_protocol AS c
        ON a.protocol_id = c.id
),

qry_subject_lab_lp_right AS (
    SELECT
        a.adrc_long_id,
        a.demographic_sex_at_birth,
        EXTRACT(YEAR FROM (AGE(CURRENT_DATE, a.dob))) AS age,
        a.last_dx,
        b.*,
        ref.subject_id AS ref_subject_id,
        ref.protocol_id AS ref_protocol_id,
        ref.title AS protocol_title,
        ref.subject_referred_status_combo AS status,
        ref.subject_referred_status_date AS status_date
    FROM adrc.tbl_subject AS a
    RIGHT JOIN adrc.tbl_subject_lab_lp AS b
        ON b.subject_id = a.id
    RIGHT JOIN (
        SELECT * FROM qry_subject_referred AS a
        WHERE
            (a.require_lumbar_puncture = True)
            AND (a.subject_referred_status_combo = 'POST-CONSENT-COMPLETED' OR a.subject_referred_status_combo = 'ENROLLED/CONSENTED')
    ) AS ref
        ON (ref.protocol_id = b.protocol_id) AND (ref.subject_id = b.subject_id)
),

qry_subject_lab_lp AS (
    SELECT *
    FROM qry_subject_lab_lp_left
    UNION
    SELECT * FROM qry_subject_lab_lp_right AS b
    WHERE b.ccs_extracted > 0
    ORDER BY subject_id, extracted_date NULLS FIRST
)

SELECT
    adrc_long_id,
    demographic_sex_at_birth,
    age,
    last_dx,
    subject_id,
    extracted_date AS lp_date_extracted,
    protocol_id,
    ccs_extracted AS lp_ccs_extracted,
    notes,
    adrc_visit,
    csf_sid AS lp_csfid,
    analyzed AS lp_analyzed,
    ncrad_collected_date AS lp_date_ncrad_collected,
    ncrad_sent_date AS lp_date_ncrad_sent,
    local_lab_send_date AS lp_date_local_lab_sent,
    scheduled_date AS lp_date_scheduled,
    title AS protocol_title,
    subject_referred_status_combo,
    subject_referred_status_date
FROM qry_subject_lab_lp
