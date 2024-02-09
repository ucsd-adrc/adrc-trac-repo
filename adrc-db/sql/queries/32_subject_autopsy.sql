UPDATE adrc.tbl_subject
SET 
  first_name = 'John',
  middle_name = 'Doe',
  last_name = 'Smith',
  dob = '1990-01-01',
  dod = '2023-05-15',
  demographic_sex_at_birth = 'Male'
WHERE id = 100;

INSERT INTO adrc.tbl_subject_contacts (id, subject_id, contact_type, relationship_with_subject, live_with_subject, is_mailing_address_combo, agree_contact_for_scheduling_combo, autopsy_contact, first_name, middle_name, last_name, address_street1, address_street2, address_city, address_state, address_zip, comment, email_primary, email_secondary, tel_home, tel_work, tel_mobile, tel_other, preferred_phone)
VALUES (
  100,
  1,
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
  'NewEmailSecondary',
  'NewTelHome',
  'NewTelWork',
  'NewTelMobile',
  'NewTelOther',
  'NewPreferredPhone'
);

