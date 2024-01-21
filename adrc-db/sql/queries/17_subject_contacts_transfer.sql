insert into adrc.tbl_subject_contacts
(
    id, 
    subject_id,
    contact_type,
    relationship_with_subject,
    -- + relationship duration
    -- + live_alone
    live_with_subject,
    mailing_address,
    contact_for_scheduling,
    autopsy_contact,
    first_name,
    middle_name,
    last_name, 
    -- + facility_type
    salutation,
    salutation_2,
    include_in_email_blasts,
    -- + organization_company
    address_street1,
    address_street2,
    address_city,
    address_state,
    address_zip,
    comment,
    email_primary,
    email_secondary,
    tel_home,
    tel_work,
    tel_mobile,
    tel_other,
    preferred_phone
)
select
    newcontactinfo_rec_id                   as id,
    subject_rec_id                          as subject_id,
    subject_contact_address1_type           as contact_type,
    subject_contact_type                    as relationship_with_subject,
    -- + subject_contact_relationship_duration
    -- + subject_contact_live_alone
    subject_contact_live_with_subject       as live_with_subject,
    subject_contact_mailing_address         as mailing_address,
    contact_for_scheduling                  as contact_for_scheduling,
    "Autopsy_contact"                       as autopsy_contact,
    subject_contact_fname                   as first_name,
    subject_contact_mname                   as middle_name,
    subject_contact_lname                   as last_name,
    -- + subject_contact_facility_type
    subject_title_salutation                as salutation,
    subject_title_salutation_2              as salutation_2,
    include_in_email_blasts                 as include_in_email_blasts,
    -- + subject_contact_organization_company
    subject_contact_address1_street1        as address_street1,
    subject_contact_address1_street2        as address_street2,
    subject_contact_address1_city           as address_city,
    subject_contact_address1_state          as address_state,
    subject_contact_address1_zip            as address_zip,
    subject_contact_comment                 as comment,
    subject_contact_email_primary           as email_primary,
    subject_contact_email_secondary         as email_secondary,
    subject_contact_tel_home                as tel_home,
    subject_contact_tel_work                as tel_work,
    subject_contact_tel_mobile              as tel_mobile,
    subject_contact_tel_fax                 as tel_other,
    subject_contact_preferred_phone         as preferred_phone
from transfer.tbl_subject_contacts;

SELECT setval('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));