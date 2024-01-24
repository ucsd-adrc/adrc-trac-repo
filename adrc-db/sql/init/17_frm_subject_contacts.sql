ALTER TABLE adrc.tbl_subject_contacts
ADD COLUMN contact_type                        varchar(255),
ADD COLUMN relationship_with_subject           varchar(255),
-- ADD COLUMN relationship_duration
-- ADD COLUMN live_alone
ADD COLUMN live_with_subject                   boolean,
ADD COLUMN mailing_address                     varchar(255), -- refer to combo_yes_no
ADD COLUMN contact_for_scheduling              varchar(255), -- refer to combo_yes_no_unknown
ADD COLUMN autopsy_contact                     boolean,
ADD COLUMN first_name                          varchar(255),
ADD COLUMN middle_name                         varchar(255),
ADD COLUMN last_name                           varchar(255),
-- ADD COLUMN facility_type
ADD COLUMN salutation                          varchar(255),
ADD COLUMN salutation_2                        varchar(255),
ADD COLUMN include_in_email_blasts             boolean default true,
-- ADD COLUMN organization_company
ADD COLUMN address_street1                     varchar(255),
ADD COLUMN address_street2                     varchar(255),
ADD COLUMN address_city                        varchar(255),
ADD COLUMN address_state                       varchar(255),
ADD COLUMN address_zip                         varchar(255),
ADD COLUMN comment                             varchar(255),
ADD COLUMN email_primary                       varchar(255),
ADD COLUMN email_secondary                     varchar(255),
ADD COLUMN tel_home                            varchar(255),
ADD COLUMN tel_work                            varchar(255),
ADD COLUMN tel_mobile                          varchar(255),
ADD COLUMN tel_other                           varchar(255),
ADD COLUMN preferred_phone                     varchar(255);