CREATE OR REPLACE VIEW adrc.qry_subject_contacts_nok AS (
    SELECT
        subject_id AS subject_rec_id,
        first_name AS nfname,
        last_name AS nlname,
        live_with_subject AS nrelation,
        relationship_with_subject AS nduration,
        mailing_address_street1 AS nstreet1,
        mailing_address_street2 AS nstreet2,
        mailing_address_city AS ncity,
        mailing_address_state AS nstate,
        mailing_address_zip AS nzip,
        phone_primary AS nhome,
        phone_alt AS nwork,
        CASE
            WHEN phone_primary_mobile THEN phone_primary
            WHEN phone_alt_mobile THEN phone_alt
            ELSE NULL
        END AS nmobile,
        email_primary AS nemail
    FROM
        adrc.tbl_subject_contacts
    WHERE
        contact_type = 'Next of Kin'
);
