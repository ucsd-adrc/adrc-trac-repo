UPDATE adrc.tbl_subject
SET 
  first_name = 'John',
  middle_name = 'Doe',
  last_name = 'Smith',
  dob = '1990-01-01',
  dod = '2023-05-15'
WHERE id = 1;

-- INSERT statement
INSERT INTO adrc.tbl_subject_contacts (
  subject_id, 
  contact_type, 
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
  email_secondary, 
  tel_home, 
  tel_work, 
  tel_mobile, 
  tel_other, 
  preferred_phone,
  live_with_subject,
  is_mailing_address_combo,
  agree_contact_for_scheduling_combo,
  autopsy_contact
)
VALUES (
  1, -- subject_id
  'Informant', -- contact_type
  'John', -- first_name
  'Doe', -- middle_name
  'Smith', -- last_name
  '123 Main St', -- address_street1
  'Apt 456', -- address_street2
  'Cityville', -- address_city
  'Stateville', -- address_state
  '12345', -- address_zip
  'NewComment', -- comment
  'NewEmailPrimary', -- email_primary
  'NewEmailSecondary', -- email_secondary
  'NewTelHome', -- tel_home
  'NewTelWork', -- tel_work
  'NewTelMobile', -- tel_mobile
  'NewTelOther', -- tel_other
  'NewPreferredPhone', -- preferred_phone
  false, -- live_with_subject
  'Yes', -- is_mailing_address_combo
  'No', -- agree_contact_for_scheduling_combo
  true -- autopsy_contact
);