ALTER TABLE adrc.tbl_subject
DROP CONSTRAINT tbl_subject_name;

ALTER TABLE adrc.tbl_subject
ADD COLUMN email_primary VARCHAR(255),
ADD CONSTRAINT tbl_subject_name
UNIQUE (first_name, middle_name, last_name, dob, email_primary);
