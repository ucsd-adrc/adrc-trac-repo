CREATE OR REPLACE VIEW adrc.qry_subject_referred_lab_record_count AS
SELECT
	A.protocol_id,
	A.subject_id,
	A.subject_referred_status_combo,
	CASE
		WHEN B.require_mri
		THEN (
			SELECT COUNT(*)
			FROM adrc.tbl_subject_lab_mri AS B
			WHERE
				B.subject_id = A.subject_id
		)
		ELSE -1
	END	AS mri_count,
	CASE
		WHEN B.require_pet_amyloid
		THEN (
			SELECT COUNT(*)
			FROM adrc.tbl_subject_lab_amyloid AS B
			WHERE
				B.subject_id = A.subject_id AND
				B.combo_pet_image_type = 'Amy'
		)
		ELSE -1
	END AS amy_count,
	CASE 
		WHEN B.require_pet_tau 
		THEN (
			SELECT COUNT(*)
			FROM adrc.tbl_subject_lab_amyloid AS B
			WHERE
				B.subject_id = A.subject_id AND
				B.combo_pet_image_type = 'Tau'
			)
		ELSE -1
	END AS tau_count,
	CASE 
		WHEN B.require_lumbar_puncture 
		THEN (
			SELECT COUNT(*)
			FROM adrc.tbl_subject_lab_lp AS B
			WHERE
				B.subject_id = A.subject_id
		)
		ELSE -1 
	END AS lp_count,
	CASE
		WHEN B.require_pwv
		THEN (
			SELECT COUNT(*)
			FROM adrc.tbl_subject_lab_pwv AS B
			WHERE
				B.subject_id = A.subject_id
		)
		ELSE -1
	END AS pwv_count
FROM
	adrc.tbl_subject_referred AS A LEFT JOIN
	adrc.tbl_protocol AS B ON A.protocol_id = B.id
WHERE
	A.subject_referred_status_combo IN ('ENROLLED/CONSENTED', 'POST-CONSENT-COMPLETED')
ORDER BY
	protocol_id,
	subject_id
