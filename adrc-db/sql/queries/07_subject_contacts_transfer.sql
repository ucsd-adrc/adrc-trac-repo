insert into adrc.tbl_subject_contacts
select
    subject_contact_address1_type           as contact_type
    subject_contact_type                    as relationship_with_subject
    subject_contact_live_with_subject       as live_with_subject
    subject_contact_mailing_address         as mailing_address
    contact_for_scheduling                  as contact_for_scheduling
    Autopsy_contact                         as autopsy_contact
    subject_contact_fname                   as first_name
    subject_contact_mname                   as middle_name
    subject_contact_lname                   as last_name
    subject_title_salutation                as salutation
    subject_title_salutation_2              as salutation_2
    include_in_email_blasts                 as include_in_email_blasts
    subject_contact_address1_street1        as address_street1
    subject_contact_address1_street2        as address_street2
    subject_contact_address1_city           as address_city
    subject_contact_address1_state          as address_state
    subject_contact_address1_zip            as address_zip
    subject_contact_email_primary           as email_primary
    subject_contact_email_secondary         as email_secondary
    subject_contact_tel_home_               as tel_home
    subject_contact_tel_work                as tel_work
    subject_contact_tel_mobile              as tel_mobile
    subject_contact_tel_fax                 as tel_other
    subject_contact_preferred_phone         as preferred_phone
    subject_contact_comment                 as comment
from transfer.tbl_subject_contacts_request
