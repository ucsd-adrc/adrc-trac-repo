CREATE OR REPLACE VIEW adrc.qry_old_pending_protocols AS
WITH qry_old_pending_protocols_sub AS (
  SELECT
    A.subject_id                                    						AS subject_id,
    C.title                                                     As title,
    COALESCE(A.protocol_id, 0)                      						AS protocol_id,
    A.subject_referred_status_date                  						AS subject_referred_status_date,
    COALESCE(A.subject_referred_status_combo, '')   						AS subject_referred_status_combo,
    COALESCE(A.subject_referred_status_reason, '')  						AS subject_referred_status_reason,
    COALESCE(A.subject_referred_status_comment, '') 						AS subject_referred_status_comment,
    COALESCE(A.protocol_key, '')																AS protocol_key,
    COALESCE(A.referral_source_combo, '')           						AS referral_source_combo,
    A.consent_date                                              AS consent_date,
    EXTRACT(YEAR FROM AGE(CURRENT_DATE, A.subject_referred_status_date)) * 12 
    + EXTRACT(MONTH FROM AGE(CURRENT_DATE, A.subject_referred_status_date))			AS data_age_month,			
    B.adrc_long_id                         											AS adrc_long_id,
    B.first_name                        												AS first_name,
    B.last_name                         												AS last_name
  FROM        adrc.tbl_subject_referred as A
  LEFT JOIN   adrc.tbl_subject          as B ON A.subject_id = B.id
  LEFT JOIN   adrc.tbl_protocol         as C ON A.protocol_id = C.id
)
SELECT
  subject_id,
  title,
  protocol_id,
  subject_referred_status_date,
  subject_referred_status_combo,
  subject_referred_status_reason,
  subject_referred_status_comment,
  protocol_key,
  referral_source_combo,
  consent_date,
  data_age_month,			
  adrc_long_id,
  first_name,
  last_name
FROM qry_old_pending_protocols_sub
WHERE (subject_referred_status_combo = 'PENDING' AND data_age_month >= 6)
ORDER BY protocol_id