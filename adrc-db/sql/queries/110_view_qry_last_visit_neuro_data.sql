CREATE OR REPLACE VIEW transfer.qry_last_visit_nursing AS (
WITH last_neuro_visit AS (
	SELECT
    	v1.subject_id,
    	MAX(v1.neuro_date) AS most_recent_neurodate
	FROM
    	adrc.tbl_visits v1
	WHERE
    	v1.neuro_date IS NOT NULL
	GROUP BY
    	v1.subject_id
)
SELECT
	lnv.subject_id,  
	lnv.most_recent_neurodate AS neurodate,  
	visits.yr_in_study AS yrinstudy_neuro
FROM
	last_neuro_visit lnv
JOIN
	adrc.tbl_visits visits ON lnv.subject_id = visits.subject_id
	AND lnv.most_recent_neurodate = visits.neuro_date  
ORDER BY
	visits.subject_id;
)