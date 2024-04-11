ALTER TABLE adrc.tbl_subject
    ADD COLUMN patient_type                                                VARCHAR(255),
    ADD COLUMN patient_type_note                                           VARCHAR(255),
    ADD COLUMN mortuary_plans                                              VARCHAR(255);

ALTER TABLE adrc.tbl_subject_contacts
    ADD COLUMN first_name                          VARCHAR(255),
    ADD COLUMN middle_name                         VARCHAR(255),
    ADD COLUMN last_name                           VARCHAR(255),
    ADD COLUMN contact_type                        VARCHAR(255),
    ADD COLUMN relationship_with_subject           VARCHAR(255),
    ADD COLUMN address_street1                     VARCHAR(255),
    ADD COLUMN address_street2                     VARCHAR(255),
    ADD COLUMN address_city                        VARCHAR(255),
    ADD COLUMN address_state                       VARCHAR(255),
    ADD COLUMN address_zip                         VARCHAR(255);