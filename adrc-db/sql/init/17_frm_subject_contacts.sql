ALTER TABLE adrc.tbl_subject_contacts
ADD COLUMN contact_type                        VARCHAR(255),
ADD COLUMN relationship_with_subject           VARCHAR(255),
-- ADD COLUMN relationship_duration
-- ADD COLUMN live_alone
ADD COLUMN live_with_subject                   BOOLEAN,
ADD COLUMN mailing_address                     VARCHAR(255), -- refer TO combo_yes_no
ADD COLUMN contact_for_scheduling              VARCHAR(255), -- refer TO combo_yes_no_unknown
ADD COLUMN autopsy_contact                     BOOLEAN,
ADD COLUMN first_name                          VARCHAR(255),
ADD COLUMN middle_name                         VARCHAR(255),
ADD COLUMN last_name                           VARCHAR(255),
-- ADD COLUMN facility_type
ADD COLUMN salutation                          VARCHAR(255),
ADD COLUMN salutation_2                        VARCHAR(255),
ADD COLUMN include_in_email_blasts             BOOLEAN DEFAULT true,
-- ADD COLUMN organization_company
ADD COLUMN address_street1                     VARCHAR(255),
ADD COLUMN address_street2                     VARCHAR(255),
ADD COLUMN address_city                        VARCHAR(255),
ADD COLUMN address_state                       VARCHAR(255),
ADD COLUMN address_zip                         VARCHAR(255),
ADD COLUMN comment                             VARCHAR(255),
ADD COLUMN email_primary                       VARCHAR(255),
ADD COLUMN email_secondary                     VARCHAR(255),
ADD COLUMN tel_home                            VARCHAR(255),
ADD COLUMN tel_work                            VARCHAR(255),
ADD COLUMN tel_mobile                          VARCHAR(255),
ADD COLUMN tel_other                           VARCHAR(255),
ADD COLUMN preferred_phone                     VARCHAR(255);