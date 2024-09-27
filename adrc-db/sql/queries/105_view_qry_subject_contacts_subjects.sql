CREATE OR REPLACE VIEW adrc.qry_subject_contacts_subjects AS (
    SELECT
        sc.subject_id,
        sc.address_street1 AS street1,
        sc.address_street2 AS street2,
        sc.address_city AS city,
        sc.address_state AS state,
        sc.address_zip AS zip,
        sc.phone_primary AS home,
        sc.phone_alt AS work,
        sc.phone_primary_mobile AS mobile,
        sc.email_primary AS email,
        s.demographic_language_testing AS language_testing
    FROM
        adrc.tbl_subject_contacts sc
    JOIN
        adrc.tbl_subject s ON sc.subject_id = s.id
    WHERE
        sc.contact_type = 'Subject'
);
