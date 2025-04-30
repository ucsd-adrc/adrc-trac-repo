UPDATE adrc.tbl_subject_contacts AS dest
SET
    subject_id = src.subject_rec_id,
    contact_type = src.subject_contact_address1_type,
    relationship_with_subject = src.subject_contact_type,
    live_with_subject = src.subject_contact_live_with_subject,
    is_mailing_address_combo = src.subject_contact_mailing_address,
    agree_contact_for_scheduling_combo = src.contact_for_scheduling,
    autopsy_contact = src."Autopsy_contact",
    first_name = src.subject_contact_fname,
    middle_name = src.subject_contact_mname,
    last_name = src.subject_contact_lname,
    salutation = src.subject_title_salutation,
    include_in_email_blasts = src.include_in_email_blasts,
    address_street1 = src.subject_contact_address1_street1,
    address_street2 = src.subject_contact_address1_street2,
    address_city = src.subject_contact_address1_city,
    address_state = src.subject_contact_address1_state,
    address_zip = src.subject_contact_address1_zip,
    mailing_address_street1 = src.subject_contact_address1_street1,
    mailing_address_street2 = src.subject_contact_address1_street2,
    mailing_address_city = src.subject_contact_address1_city,
    mailing_address_state = src.subject_contact_address1_state,
    mailing_address_zip = src.subject_contact_address1_zip,
    comment = src.subject_contact_comment,
    email_primary = src.subject_contact_email_primary,
    email_secondary = src.subject_contact_email_secondary
FROM transfer.tbl_subject_contacts AS src
WHERE dest.id = src.newcontactinfo_rec_id;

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
