CREATE OR REPLACE VIEW adrc.qry_consent_autopsy AS
SELECT 
    tbl_subject.id, 
    tbl_subject.regtry_id, 
    tbl_subject.last_name, 
    tbl_subject.first_name, 
    tbl_subject.demographic_procedure_consent_autopsy, 
    tbl_subject.subject_status
FROM tbl_subject
WHERE (((tbl_subject.demographic_procedure_consent_autopsy) IS NOT NULL) 
AND ((tbl_subject.status)!="Deceased" OR (tbl_subject.subject_status) IS NULL))
ORDER BY tbl_subject.last_name, tbl_subject.first_name;



