-- Separate these columns to overwrite trigger changes
UPDATE adrc.tbl_subject_contacts AS dest
SET
    address_street1 = src.subject_contact_address1_street1,
    address_street2 = src.subject_contact_address1_street2,
    address_city = src.subject_contact_address1_city,
    address_state = src.subject_contact_address1_state,
    address_zip = src.subject_contact_address1_zip
FROM transfer.tbl_subject_contacts AS src
WHERE dest.id = src.newcontactinfo_rec_id;
