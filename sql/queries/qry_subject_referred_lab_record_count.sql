CREATE OR REPLACE VIEW adrc.qry_subject_referred_lab_record_count AS
SELECT
    a.protocol_id,
    a.subject_id,
    a.subject_referred_status_combo,
    CASE
        WHEN b.require_mri
            THEN (
                SELECT COUNT(*)
                FROM adrc.tbl_subject_lab_mri AS b
                WHERE
                    b.subject_id = a.subject_id
            )
        ELSE -1
    END AS mri_count,
    CASE
        WHEN b.require_pet_amyloid
            THEN (
                SELECT COUNT(*)
                FROM adrc.tbl_subject_lab_amyloid AS b
                WHERE
                    b.subject_id = a.subject_id AND
                    b.combo_pet_image_type = 'Amy'
            )
        ELSE -1
    END AS amy_count,
    CASE
        WHEN b.require_pet_tau
            THEN (
                SELECT COUNT(*)
                FROM adrc.tbl_subject_lab_amyloid AS b
                WHERE
                    b.subject_id = a.subject_id AND
                    b.combo_pet_image_type = 'Tau'
            )
        ELSE -1
    END AS tau_count,
    CASE
        WHEN b.require_lumbar_puncture
            THEN (
                SELECT COUNT(*)
                FROM adrc.tbl_subject_lab_lp AS b
                WHERE
                    b.subject_id = a.subject_id
            )
        ELSE -1
    END AS lp_count,
    CASE
        WHEN b.require_pwv
            THEN (
                SELECT COUNT(*)
                FROM adrc.tbl_subject_lab_pwv AS b
                WHERE
                    b.subject_id = a.subject_id
            )
        ELSE -1
    END AS pwv_count
FROM
    adrc.tbl_subject_referred AS a LEFT JOIN
    adrc.tbl_protocol AS b ON a.protocol_id = b.id
WHERE
    a.subject_referred_status_combo IN ('ENROLLED/CONSENTED', 'POST-CONSENT-COMPLETED')
ORDER BY
    protocol_id,
    subject_id
