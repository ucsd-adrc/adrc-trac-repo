CREATE OR REPLACE VIEW adrc.qry_subject_contacts_NOK AS (
SELECT
	subject_id AS subject_rec_id,
	first_name AS nFname,
	last_name AS nLname,
	live_with_subject AS nRelation,
	relationship_with_subject AS nDuration,
	address_street1 AS nStreet1,
	address_street2 AS nStreet2,
	address_city AS nCity,
	address_state AS nState,
	address_zip AS nZip,
	phone_primary AS nHome,
	phone_alt AS nWork,
	CASE
    	WHEN phone_primary_mobile THEN phone_primary
    	WHEN phone_alt_mobile THEN phone_alt
    	ELSE NULL
	END AS nMobile,
	email_primary AS nEmail
FROM
	adrc.tbl_subject_contacts
WHERE
	contact_type = 'Next of Kin';
)