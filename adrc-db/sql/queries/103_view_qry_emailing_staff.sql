CREATE OR REPLACE VIEW adrc.qry_emailing_staff AS (
    SELECT 
        email_primary,
        last_name,
        first_name,
        is_active,
        is_from_ucsd, 
        has_clinician
    FROM adrc.tbl_staff
    WHERE email_primary IS NOT NULL
)