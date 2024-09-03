CREATE OR REPLACE VIEW adrc.qry_old_pending_protocols AS
WITH qry_old_pending_protocols_sub AS (
  SELECT
    A.subject_id                                    						AS tracid,
    C.title                                                     As protocol,
    COALESCE(A.protocol_id, 0)                      						AS protocol_id,
    A.subject_referred_status_date                  						AS status_date,
    COALESCE(A.subject_referred_status_combo, '')   						AS status,
    COALESCE(A.subject_referred_status_reason, '')  						AS status_reason,
    COALESCE(A.subject_referred_status_comment, '') 						AS status_comment,
    EXTRACT(YEAR FROM AGE(CURRENT_DATE, A.subject_referred_status_date)) * 12 
    + EXTRACT(MONTH FROM AGE(CURRENT_DATE, A.subject_referred_status_date))			AS data_age_month,			
    B.adrc_long_id                         											AS adrc_long_id
  FROM        adrc.tbl_subject_referred as A
  LEFT JOIN   adrc.tbl_subject          as B ON A.subject_id = B.id
  LEFT JOIN   adrc.tbl_protocol         as C ON A.protocol_id = C.id
)
SELECT
  tracid,
  protocol,
  protocol_id,
  status_date,
  status,
  status_reason,
  status_comment,
  data_age_month,			
  adrc_long_id
FROM qry_old_pending_protocols_sub
WHERE (status = 'PENDING' AND data_age_month >= 6)
ORDER BY protocol_id, tracid