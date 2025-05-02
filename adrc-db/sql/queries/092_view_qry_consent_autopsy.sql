CREATE OR REPLACE VIEW adrc.qry_consent_autopsy AS
SELECT
    a.id,
    a.adrc_long_id,
    a.last_name,
    a.first_name,
    a.demographic_procedure_consent_autopsy,
    a.subject_status
FROM adrc.qry_protocol_long_enrolled AS a
WHERE (
    (a.demographic_procedure_consent_autopsy IS NOT NULL)
    AND (a.subject_status != 'POST-CONSENT-DIED' OR a.subject_status IS NULL)
)
ORDER BY a.last_name, a.first_name;
