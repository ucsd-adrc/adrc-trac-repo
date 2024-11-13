CREATE OR REPLACE VIEW adrc.qry_consent_autopsy AS
SELECT
    adrc.tbl_subject.id,
    adrc.tbl_subject.adrc_long_id,
    adrc.tbl_subject.last_name,
    adrc.tbl_subject.first_name,
    adrc.tbl_subject.demographic_procedure_consent_autopsy,
    adrc.tbl_subject.subject_status
FROM adrc.tbl_subject
WHERE (
    ((adrc.tbl_subject.demographic_procedure_consent_autopsy) IS NOT NULL)
    AND ((adrc.tbl_subject.subject_status) <> 'Deceased' OR (adrc.tbl_subject.subject_status) IS NULL)
)
ORDER BY adrc.tbl_subject.last_name, adrc.tbl_subject.first_name;
