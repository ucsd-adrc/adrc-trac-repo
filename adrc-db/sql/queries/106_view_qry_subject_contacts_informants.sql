CREATE OR REPLACE VIEW adrc.qry_subject_contacts_informants AS (
SELECT
	subject_id AS subject_rec_id,
	first_name AS iFname,
	last_name AS iLname,
	live_with_subject AS iRelation,
	relationship_with_subject AS iDuration,
	address_street1 AS iStreet1,
	address_street2 AS iStreet2,
	address_city AS iCity,
	address_state AS iState,
	address_zip AS iZip,
	phone_primary AS iHome,
	phone_alt AS iWork,
	CASE
    	WHEN phone_primary_mobile THEN phone_primary
    	WHEN phone_alt_mobile THEN phone_alt
    	ELSE NULL
	END AS iMobile,
	email_primary AS iEmail
FROM
	adrc.tbl_subject_contacts
WHERE
	contact_type = 'Informant';
)