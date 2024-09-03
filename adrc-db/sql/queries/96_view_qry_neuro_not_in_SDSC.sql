CREATE OR REPLACE VIEW adrc.qry_neuro_not_entered_at_sdsc AS (
	SELECT B.adrc_long_id, 
	B.id AS subject_id, 
	A.yr_in_study, 
	A.neuro_date, 
	A.visit_md, 
	A.neuro_dx
	FROM adrc.tbl_visits AS A
	LEFT JOIN adrc.tbl_subject AS B ON A.subject_id = B.id
	WHERE (((B.adrc_long_id) Is Not Null) AND ((A.neuro_date) Is Not Null And (A.neuro_date)<CURRENT_DATE And (A.neuro_date)>'01/01/2020') AND ((A.neuro_dx) Is Null))
)
