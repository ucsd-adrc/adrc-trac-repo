UPDATE adrc.tbl_subject
SET
    first_name = 'John',
    middle_name = 'Doe',
    last_name = 'Smith',
    dob = '1990-01-01',
    dod = '2023-05-15',
    demographic_sex_at_birth = 'Male',
    patient_type = 'informat',
    patient_type_notes = 'testing',
    mortuary_plans = 'none'

WHERE id = 100;

INSERT INTO adrc.tbl_subject_contacts (
    subject_id,
    contact_type,
    relationship_with_subject,
    live_with_subject,
    is_mailing_address_combo,
    agree_contact_for_scheduling_combo,
    autopsy_contact,
    first_name,
    middle_name,
    last_name,
    address_street1,
    address_street2,
    address_city,
    address_state,
    address_zip,
    comment,
    email_primary,
    email_secondary
)
VALUES (
    100,
    'Informant',
    'Spouse',
    false,
    'Yes',
    'No',
    true,
    'John',
    'Doe',
    'Doe',
    '123 Main St',
    'Apt 456',
    'Cityville',
    'Stateville',
    '12345',
    'NewComment',
    'NewEmailPrimary',
    'NewEmailSecondary'
);

-- Separate these columns to overwrite trigger changes
UPDATE adrc.tbl_subject_contacts AS dest
SET
    address_street1 = '123 Main St',
    address_street2 = 'Apt 456',
    address_city = 'Cityville',
    address_state = 'Stateville',
    address_zip = '12345'
WHERE dest.subject_id = 100 AND dest.contact_type = 'Informant';
