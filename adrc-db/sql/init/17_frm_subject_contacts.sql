ALTER TABLE adrc.tbl_subject_contacts
ADD COLUMN contact_type                        VARCHAR(255),
ADD COLUMN relationship_with_subject           VARCHAR(255),
ADD COLUMN relationship_duration               VARCHAR(255),
ADD COLUMN live_alone                          BOOLEAN,
ADD COLUMN live_with_subject                   BOOLEAN,
ADD COLUMN is_mailing_address_combo            VARCHAR(255), -- refer TO combo_yes_no
ADD COLUMN agree_contact_for_scheduling_combo  VARCHAR(255), -- refer TO combo_yes_no_unknown
ADD COLUMN autopsy_contact                     BOOLEAN,
ADD COLUMN first_name                          VARCHAR(255),
ADD COLUMN middle_name                         VARCHAR(255),
ADD COLUMN last_name                           VARCHAR(255),
ADD COLUMN facility_type                       VARCHAR(255),
ADD COLUMN salutation                          VARCHAR(255),
ADD COLUMN include_in_email_blasts             BOOLEAN DEFAULT true,
ADD COLUMN organization_company                VARCHAR(255),
ADD COLUMN address_street1                     VARCHAR(255),
ADD COLUMN address_street2                     VARCHAR(255),
ADD COLUMN address_city                        VARCHAR(255),
ADD COLUMN address_state                       VARCHAR(255),
ADD COLUMN address_zip                         VARCHAR(255),
ADD COLUMN comment                             VARCHAR(255),
ADD COLUMN email_primary                       VARCHAR(255),
ADD COLUMN email_secondary                     VARCHAR(255),
ADD COLUMN phone_primary                       VARCHAR(255),
ADD COLUMN phone_primary_mobile                VARCHAR(255), -- refer TO combo_yes_no
ADD COLUMN phone_alt                           VARCHAR(255),
ADD COLUMN phone_alt_mobile                    VARCHAR(255), -- refer TO combo_yes_no