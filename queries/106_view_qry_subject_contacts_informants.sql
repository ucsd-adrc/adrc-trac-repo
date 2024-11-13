CREATE OR REPLACE VIEW adrc.qry_subject_contacts_informants AS (
    SELECT
        subject_id AS subject_rec_id,
        first_name AS ifname,
        last_name AS ilname,
        live_with_subject AS irelation,
        relationship_with_subject AS iduration,
        mailing_address_street1 AS istreet1,
        mailing_address_street2 AS istreet2,
        mailing_address_city AS icity,
        mailing_address_state AS istate,
        mailing_address_zip AS izip,
        phone_primary AS ihome,
        phone_alt AS iwork,
        CASE
            WHEN phone_primary_mobile THEN phone_primary
            WHEN phone_alt_mobile THEN phone_alt
            ELSE NULL
        END AS imobile,
        email_primary AS iemail
    FROM
        adrc.tbl_subject_contacts
    WHERE
        contact_type = 'Informant'
);
