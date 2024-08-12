CREATE OR REPLACE VIEW adrc.qry_subject_lab_pet AS 
WITH qry_subject_referred AS (
	SELECT A.subject_id,
	A.protocol_id,
	A.subject_referred_status_combo,
	A.subject_referred_status_date,
	A.subject_referred_status_comment,
	A.subject_referred_status_reason,
	B.facilitating_program_combo,
	B.referral_source_combo,
	B.referral_comments,
	D.contact_dx,
	C.last_dx,
	C.hispanic,
	C.demographic_language_1,
	C.demographic_language_1_degree,
	C.demographic_language_2,
	C.demographic_language_2_degree,
	C.demographic_language_3,
	E.title,
	E.require_lumbar_puncture,
	E.require_mri,
	E.require_pet_tau
	FROM adrc.tbl_subject_referred AS A
	LEFT JOIN adrc.tbl_recruitment AS B
	ON A.subject_id = B.subject_id
	LEFT JOIN adrc.tbl_subject AS C 
	ON C.id = A.subject_id
	LEFT JOIN adrc.tbl_subject_screen AS D
	ON D.subject_id = A.subject_id
	LEFT JOIN adrc.tbl_protocol AS E
	ON E.id = A.protocol_id
),
qry_subject_lab_pet_LEFT AS (
	SELECT B.adrc_long_id,
	B.demographic_sex_at_birth,
	EXTRACT(YEAR FROM (AGE(CURRENT_DATE, B.dob))) AS age,
	B.last_dx,
	A.*,
	ref.subject_id AS ref_subject_id,
	ref.protocol_id AS ref_protocol_id,
	C.title AS protocol_title,
	ref.subject_referred_status_combo,
	ref.subject_referred_status_date
	FROM adrc.tbl_subject_lab_amyloid AS A
	LEFT JOIN adrc.tbl_subject AS B 
	ON A.subject_id = B.id
	LEFT JOIN adrc.tbl_subject_referred AS ref
	ON ref.subject_id = A.subject_id AND ref.protocol_id = A.protocol_id
	LEFT JOIN adrc.tbl_protocol AS C
	ON A.protocol_id = C.id
),
qry_subject_lab_pet_RIGHT AS (
	SELECT A.adrc_long_id,
	A.demographic_sex_at_birth,
	EXTRACT(YEAR FROM (AGE(CURRENT_DATE, A.dob))) AS age,
	A.last_dx,
	B.*,
	ref.subject_id AS ref_subject_id,
	ref.protocol_id AS ref_protocol_id,
	ref.title AS protocol_title,
	ref.subject_referred_status_combo AS status,
	ref.subject_referred_status_date AS status_date
	FROM adrc.tbl_subject AS A
	RIGHT JOIN adrc.tbl_subject_lab_amyloid AS B
	ON B.subject_id = A.id
	RIGHT JOIN (SELECT * FROM qry_subject_referred AS A
			   WHERE (A.require_pet_tau = True) 
				AND (A.subject_referred_status_combo = 'Completed' OR A.subject_referred_status_combo = 'Enrolled')) AS ref
	ON (ref.protocol_id = B.protocol_id) AND (ref.subject_id = B.subject_id) 
),
qry_subject_pet AS (
	SELECT * 
	FROM qry_subject_lab_pet_LEFT AS A
	UNION SELECT * FROM qry_subject_lab_pet_RIGHT AS B
	ORDER BY subject_id, scanned_date
)
SELECT adrc_long_id,
    demographic_sex_at_birth,
    age,
    last_dx,
    subject_id,
    protocol_id,
    scanned_date,
    combo_scan_available,
    combo_pet_image_type,
    ref_subject_id,
    ref_protocol_id,
    protocol_title,
    subject_referred_status_combo,
    subject_referred_status_date
FROM qry_subject_pet