CREATE OR REPLACE VIEW transfer.qry_last_visit_nursing_data AS (
WITH last_visit_nursing AS (
	SELECT v1.subject_id,
       	MAX(v1.exam_date) AS last_exam  
	FROM adrc.tbl_visits v1
	WHERE v1.exam_date IS NOT NULL
  	AND v1.exam_date < NOW()  
	GROUP BY v1.subject_id
)
SELECT
	lvn.subject_id,  
	staff.first_name AS nurse,
	visits.yr_in_study AS yrinstudy_nursing  
FROM
	last_visit_nursing lvn
LEFT JOIN
	adrc.tbl_visits visits ON lvn.subject_id = visits.subject_id
	AND lvn.last_exam = visits.exam_date  
LEFT JOIN
	adrc.tbl_staff staff ON visits.visit_coordinator = staff.id
)